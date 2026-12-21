"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  DSA_TOPICS,
  ENGINEERING_LOG,
  PROFILE,
  SKILL_SPEC_ROWS,
} from "@/data/profile";
import { LeetCodeHeatmap } from "./LeetCodeHeatmap";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-8"
        >
          <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            02 / Technical Spec
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-3xl dark:text-[#FAFAFA]">
            Skills &amp; Engineering Log
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Technical Specification Table */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-white lg:col-span-7 dark:border-zinc-800/80 dark:bg-[#111114]"
          >
            <div className="border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800/80">
              <div className="grid grid-cols-12 gap-2 font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                <span className="col-span-4">Domain</span>
                <span className="col-span-6">Technologies</span>
                <span className="col-span-2 text-right">Status</span>
              </div>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
              {SKILL_SPEC_ROWS.map((row) => (
                <div
                  key={row.index}
                  className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-12 sm:items-start sm:gap-2"
                >
                  <div className="sm:col-span-4">
                    <span className="mr-2 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                      {row.index}
                    </span>
                    <span className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {row.domain}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:col-span-6">
                    {row.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800/80 dark:bg-[#09090B] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 sm:col-span-2 sm:justify-end dark:text-zinc-400">
                    {row.stage === "Active" && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                      />
                    )}
                    <span>{row.stage}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 bg-zinc-50/70 px-5 py-3 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:bg-[#09090B]/60 dark:text-zinc-400">
              Only listing languages, frameworks, and tools used directly in coursework or personal builds.
            </div>
          </motion.div>

          {/* Compact DSA & Engineering Log Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            className="flex flex-col rounded-xl border border-zinc-200 bg-white lg:col-span-5 dark:border-zinc-800/80 dark:bg-[#111114]"
          >
            {/* DSA Practice Block */}
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                  DSA Practice · Java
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
                    <span>GFG</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {DSA_TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-700 dark:border-zinc-800/80 dark:bg-[#09090B] dark:text-zinc-300"
                  >
                    {topic}
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Log Block */}
            <div className="flex-1 border-t border-zinc-200 p-5 dark:border-zinc-800/80">
              <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
                Engineering Log · Backend Track
              </p>

              <ul className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800/80">
                {ENGINEERING_LOG.map((entry) => {
                  const isCurrent = entry.status === "In Progress";
                  return (
                    <li key={entry.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                          {entry.title}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          {isCurrent && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                            />
                          )}
                          <span>{entry.status}</span>
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {entry.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Live LeetCode Streak & Heatmap Table */}
        <div className="mt-4">
          <LeetCodeHeatmap />
        </div>
      </div>
    </section>
  );
}
