"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { DSA_TOPICS, PROFILE } from "@/data/profile";

interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface LeetCodePayload {
  configured: boolean;
  fallback?: boolean;
  error?: string;
  username?: string;
  streak?: number;
  totalActiveDays?: number;
  totalSolved?: number;
  easy?: number;
  medium?: number;
  hard?: number;
  heatmap?: HeatmapDay[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-zinc-200/70 dark:bg-zinc-800/70",
  1: "bg-[#F59E0B]/25",
  2: "bg-[#F59E0B]/50",
  3: "bg-[#F59E0B]/75",
  4: "bg-[#F59E0B]",
};

function chunkWeeks(days: HeatmapDay[]): HeatmapDay[][] {
  const weeks: HeatmapDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

export function LeetCodeHeatmap() {
  const [data, setData] = useState<LeetCodePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<HeatmapDay | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/leetcode");
        if (!res.ok) throw new Error("request failed");
        const json = (await res.json()) as LeetCodePayload;
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) {
          setData({
            configured: false,
            fallback: true,
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const weeks = useMemo(() => {
    if (data?.heatmap && data.heatmap.length > 0) {
      return chunkWeeks(data.heatmap);
    }
    return [];
  }, [data?.heatmap]);

  const isLive = Boolean(data?.configured && !data.fallback && weeks.length > 0);
  const profileUrl =
    isLive && data?.username
      ? `https://leetcode.com/u/${encodeURIComponent(data.username)}/`
      : PROFILE.socials.leetcode;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-[#111114]"
    >
      {/* Loading State */}
      {loading && (
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="h-3 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-14 animate-pulse rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800/80 dark:bg-[#09090B]"
              />
            ))}
          </div>
          <div className="mt-5 h-24 animate-pulse rounded-md bg-zinc-100 dark:bg-[#09090B]" />
        </div>
      )}

      {/* Live LeetCode Activity & Heatmap */}
      {!loading && isLive && data && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-zinc-600 uppercase dark:text-zinc-400">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
              />
              <span>LeetCode Activity · @{data.username}</span>
            </div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* 4-cell Metrics Strip */}
          <div className="grid grid-cols-2 divide-y divide-zinc-200 border-b border-zinc-200 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-zinc-800/80 dark:border-zinc-800/80">
            <div className="px-5 py-4">
              <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                Current Streak
              </p>
              <p className="mt-1 flex items-center gap-2 font-mono text-xl font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                {(data.streak ?? 0) > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#F59E0B]"
                  />
                )}
                <span>{data.streak ?? 0}d</span>
              </p>
            </div>

            <div className="border-l border-zinc-200 px-5 py-4 sm:border-l-0 dark:border-zinc-800/80">
              <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                Active Days
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                {data.totalActiveDays ?? 0}
              </p>
            </div>

            <div className="px-5 py-4">
              <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                Total Solved
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                {data.totalSolved ?? 0}
              </p>
            </div>

            <div className="border-l border-zinc-200 px-5 py-4 sm:border-l-0 dark:border-zinc-800/80">
              <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                Difficulty
              </p>
              <p className="mt-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                <span>E {data.easy ?? 0}</span>
                <span className="mx-1.5 text-zinc-400 dark:text-zinc-600">·</span>
                <span>M {data.medium ?? 0}</span>
                <span className="mx-1.5 text-zinc-400 dark:text-zinc-600">·</span>
                <span>H {data.hard ?? 0}</span>
              </p>
            </div>
          </div>

          {/* 24-Week Interactive Heatmap Grid */}
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>
                {hovered
                  ? `${hovered.date} · ${hovered.count} ${
                      hovered.count === 1 ? "submission" : "submissions"
                    }`
                  : "Last 24 weeks · hover a cell to inspect"}
              </span>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span className="text-[10px]">More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <div
                role="grid"
                aria-label="LeetCode daily submission heatmap"
                className="inline-flex gap-1"
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHovered(day)}
                        onFocus={() => setHovered(day)}
                        onMouseLeave={() => setHovered(null)}
                        title={`${day.date}: ${day.count} ${
                          day.count === 1 ? "submission" : "submissions"
                        }`}
                        aria-label={`${day.date}: ${day.count} submissions`}
                        className={`h-3 w-3 cursor-pointer rounded-[2px] transition-transform duration-100 hover:scale-125 focus:ring-1 focus:ring-[#F59E0B] focus:outline-none sm:h-3.5 sm:w-3.5 ${
                          LEVEL_CLASSES[day.level]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Fallback State when LEETCODE_USERNAME is unset or API unavailable */}
      {!loading && !isLive && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80">
            <p className="font-mono text-[11px] tracking-wider text-zinc-600 uppercase dark:text-zinc-400">
              LeetCode Activity · Java DSA Focus
            </p>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.socials.gfg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-zinc-600 transition-colors hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
              >
                <span>GeeksforGeeks</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {DSA_TOPICS.map((topic) => (
                <div
                  key={topic}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs text-[#09090B] dark:border-zinc-800/80 dark:bg-[#09090B] dark:text-zinc-200"
                >
                  {topic}
                </div>
              ))}
            </div>

            {/* Subtle muted empty 24x7 heatmap preview */}
            <div className="mt-5 overflow-x-auto pb-1">
              <div
                aria-hidden="true"
                className="inline-flex gap-1 opacity-60"
              >
                {Array.from({ length: 24 }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((__, dIdx) => (
                      <span
                        key={dIdx}
                        className="h-3 w-3 rounded-[2px] bg-zinc-200/70 sm:h-3.5 sm:w-3.5 dark:bg-zinc-800/70"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {data?.error
                ? data.error
                : "Add LEETCODE_USERNAME in .env.local to sync live streak & daily heatmap."}
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}
