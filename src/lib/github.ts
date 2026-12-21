export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  language: string | null;
  updatedAt: string;
  formattedUpdatedAt: string;
  stargazersCount: number;
}

export interface GitHubSyncResult {
  repos: GitHubRepo[];
  status: "ok" | "rate_limited" | "error";
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  updated_at: string;
  fork: boolean;
  private?: boolean;
  stargazers_count?: number;
}

const GITHUB_REPOS_URL =
  "https://api.github.com/users/COSMO-4545/repos?sort=updated&per_page=6";

const utcDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatUtcDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Recently";
  return utcDateFormatter.format(date);
}

export async function fetchGitHubRepos(): Promise<GitHubSyncResult> {
  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "lakshya-netam-portfolio",
      },
      signal: AbortSignal.timeout(5000),
    });

    if (response.status === 403 || response.status === 429) {
      return { repos: [], status: "rate_limited" };
    }

    if (!response.ok) {
      return { repos: [], status: "error" };
    }

    const raw = (await response.json()) as unknown;
    if (!Array.isArray(raw)) {
      return { repos: [], status: "error" };
    }

    const repos: GitHubRepo[] = (raw as RawGitHubRepo[])
      .filter((repo) => {
        if (!repo || repo.fork || repo.private) return false;
        const lowerName = repo.name.toLowerCase();
        return !lowerName.includes("portfolio");
      })
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description:
          repo.description?.trim() || "Public repository synced from GitHub.",
        htmlUrl: repo.html_url,
        language: repo.language,
        updatedAt: repo.updated_at,
        formattedUpdatedAt: formatUtcDate(repo.updated_at),
        stargazersCount: repo.stargazers_count ?? 0,
      }));

    return { repos, status: "ok" };
  } catch {
    return { repos: [], status: "error" };
  }
}
