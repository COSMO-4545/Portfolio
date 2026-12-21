"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Star, Terminal } from "lucide-react";
import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type JavaExpenseProject,
  type N8nAutomationProject,
  type ProjectCategory,
} from "@/data/projects";
import type { GitHubSyncResult } from "@/lib/github";

const EASE = [0.22, 1, 0.36, 1] as const;

function JavaExpenseCard({
  project,
  fullWidth,
}: {
  project: JavaExpenseProject;
  fullWidth: boolean;
}) {
  const [view, setView] = useState<"cli" | "json">("json");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-[#111114] dark:hover:border-zinc-700/80 ${
        fullWidth ? "lg:col-span-3" : "lg:col-span-2"
      }`}
    >
      {/* Top Row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            {project.category}
          </span>
          <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
            {project.title}
          </h3>
        </div>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
        {project.description}
      </p>

      {/* Monospace Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800/80 dark:bg-zinc-900/70 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Interactive Live Endpoint Preview */}
      <div className="mt-6 flex-1 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800/80 dark:bg-[#09090B]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-3.5 py-2 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
            />
            <span>LIVE PREVIEW · {project.port}</span>
          </div>

          <div
            role="tablist"
            aria-label="Preview mode"
            className="inline-flex rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-[#111114]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "cli"}
              onClick={() => setView("cli")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 font-mono text-[11px] transition-colors ${
                view === "cli"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-[#09090B]"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              <Terminal className="h-3 w-3" />
              <span>CLI Output</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "json"}
              onClick={() => setView("json")}
              className={`cursor-pointer rounded px-2 py-1 font-mono text-[11px] transition-colors ${
                view === "json"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-[#09090B]"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              GET /summary
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.pre
            key={view}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
          >
            <code>
              {view === "cli"
                ? project.cliPreview
                : project.summaryJsonPreview}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

function N8nAutomationCard({
  project,
  fullWidth,
}: {
  project: N8nAutomationProject;
  fullWidth: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-[#111114] dark:hover:border-zinc-700/80 ${
        fullWidth ? "lg:col-span-3" : "lg:col-span-1"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            {project.category}
          </span>
          <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
            {project.title}
          </h3>
        </div>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on GitHub"
          className="group inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800/80 dark:bg-zinc-900/70 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Clean Node Flow Diagram */}
      <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800/80 dark:bg-[#09090B]">
        <p className="mb-3 font-mono text-[10px] tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
          Workflow Pipeline
        </p>

        <div className="flex flex-col items-stretch">
          {project.nodeFlow.map((node, index) => (
            <div key={node.id} className="flex flex-col items-center">
              <div className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800/80 dark:bg-[#111114]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-zinc-400">
                      {node.step}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {node.label}
                    </span>
                  </div>
                  {node.active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                    />
                  )}
                </div>
                <p className="mt-0.5 pl-5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {node.detail}
                </p>
              </div>

              {index < project.nodeFlow.length - 1 && (
                <div className="flex flex-col items-center py-0.5 text-zinc-400 dark:text-zinc-600">
                  <span className="h-2.5 w-px bg-zinc-300 dark:bg-zinc-700" />
                  <ArrowDown className="h-3 w-3 -mt-0.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Docker Deployment Metadata */}
      <dl className="mt-5 space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-800/80">
        {project.dockerSpecs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center justify-between gap-2 font-mono text-[11px]"
          >
            <dt className="text-zinc-500 dark:text-zinc-400">{spec.label}</dt>
            <dd className="truncate text-[#09090B] dark:text-zinc-200">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </motion.article>
  );
}

export function ProjectsSection({
  githubData,
}: {
  githubData: GitHubSyncResult;
}) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const isFiltered = activeCategory !== "All";

  return (
    <section
      id="projects"
      className="border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              01 / Projects
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-3xl dark:text-[#FAFAFA]">
              Selected Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800/80 dark:bg-[#111114]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                    selected
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-[#09090B]"
                      : "text-zinc-500 hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-[#FAFAFA]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) =>
              project.id === "java-expense-tracker" ? (
                <JavaExpenseCard
                  key={project.id}
                  project={project}
                  fullWidth={isFiltered}
                />
              ) : (
                <N8nAutomationCard
                  key={project.id}
                  project={project}
                  fullWidth={isFiltered}
                />
              )
            )}
          </AnimatePresence>
        </motion.div>

        {/* Auto-Synced GitHub Repositories */}
        <div className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800/80">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              {githubData.status === "ok" && githubData.repos.length > 0 && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                />
              )}
              <span>Auto-Synced Repositories</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>github.com/COSMO-4545</span>
              <span className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] sm:inline dark:border-zinc-800/80 dark:bg-[#111114]">
                revalidate: 1h
              </span>
            </div>
          </div>

          {githubData.repos.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {githubData.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-zinc-400 dark:border-zinc-800/80 dark:bg-[#111114] dark:hover:border-zinc-600"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-mono text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                        {repo.name}
                      </h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA]" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/60 dark:text-zinc-400">
                    <div className="flex items-center gap-2.5">
                      {repo.language && (
                        <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300">
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazersCount > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {repo.stargazersCount}
                        </span>
                      )}
                    </div>
                    <span>{repo.formattedUpdatedAt}</span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-4 text-sm text-zinc-600 dark:border-zinc-800/80 dark:bg-[#111114] dark:text-[#A1A1AA]">
              <p className="font-mono text-xs">
                {githubData.status === "rate_limited"
                  ? "GitHub API rate limit reached — live repositories will sync automatically on next refresh."
                  : "Public repositories could not be fetched right now."}
              </p>
              <a
                href="https://github.com/COSMO-4545?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#09090B] underline decoration-zinc-300 underline-offset-4 hover:decoration-[#09090B] dark:text-[#FAFAFA] dark:decoration-zinc-700 dark:hover:decoration-[#FAFAFA]"
              >
                <span>Browse GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
