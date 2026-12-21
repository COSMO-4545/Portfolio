import { NextResponse } from "next/server";

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface AcSubmissionEntry {
  difficulty: string;
  count: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      username: string;
      submitStatsGlobal?: {
        acSubmissionNum?: AcSubmissionEntry[];
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
    } | null;
  };
}

const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

function toUtcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildHeatmapDays(calendarRaw: string | undefined): HeatmapDay[] {
  const countsByDate = new Map<string, number>();

  if (calendarRaw) {
    try {
      const parsed = JSON.parse(calendarRaw) as Record<string, unknown>;
      for (const [epochStr, countVal] of Object.entries(parsed)) {
        const epochSeconds = Number(epochStr);
        const count = Number(countVal);
        if (!Number.isFinite(epochSeconds) || !Number.isFinite(count) || count <= 0) {
          continue;
        }
        const key = toUtcDateKey(new Date(epochSeconds * 1000));
        countsByDate.set(key, (countsByDate.get(key) ?? 0) + Math.floor(count));
      }
    } catch {
      // Leave map empty if submissionCalendar is malformed
    }
  }

  // Build 24 full weeks (168 days) ending on the Saturday of the current week (UTC)
  const now = new Date();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const dayOfWeek = todayUtc.getUTCDay(); // 0 = Sun, 6 = Sat
  const endDate = new Date(todayUtc);
  endDate.setUTCDate(endDate.getUTCDate() + (6 - dayOfWeek));

  const days: HeatmapDay[] = [];
  for (let i = 167; i >= 0; i--) {
    const d = new Date(endDate);
    d.setUTCDate(d.getUTCDate() - i);
    const key = toUtcDateKey(d);
    const count = countsByDate.get(key) ?? 0;
    days.push({
      date: key,
      count,
      level: getLevel(count),
    });
  }

  return days;
}

export async function GET() {
  const username = process.env.LEETCODE_USERNAME?.trim();

  if (!username || username === "your_leetcode_username") {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "lakshya-netam-portfolio",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: true,
          fallback: true,
          error: "Unable to load live LeetCode data right now.",
        },
        { status: 200 }
      );
    }

    const payload = (await response.json()) as LeetCodeGraphQLResponse;
    const user = payload.data?.matchedUser;

    if (!user) {
      return NextResponse.json(
        {
          configured: true,
          fallback: true,
          error: "LeetCode profile could not be found.",
        },
        { status: 200 }
      );
    }

    const counts = user.submitStatsGlobal?.acSubmissionNum ?? [];
    const lookup = (difficulty: string) =>
      counts.find((c) => c.difficulty === difficulty)?.count ?? 0;

    const totalSolved = lookup("All");
    const easy = lookup("Easy");
    const medium = lookup("Medium");
    const hard = lookup("Hard");
    const streak = user.userCalendar?.streak ?? 0;
    const totalActiveDays = user.userCalendar?.totalActiveDays ?? 0;
    const heatmap = buildHeatmapDays(user.userCalendar?.submissionCalendar);

    return NextResponse.json(
      {
        configured: true,
        fallback: false,
        username: user.username,
        streak,
        totalActiveDays,
        totalSolved,
        easy,
        medium,
        hard,
        heatmap,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        configured: true,
        fallback: true,
        error: "Unable to load live LeetCode data right now.",
      },
      { status: 200 }
    );
  }
}
