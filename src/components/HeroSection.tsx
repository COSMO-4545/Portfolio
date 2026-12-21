"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {/* Status Pill */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800/80 dark:bg-[#111114] dark:text-[#A1A1AA]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
          />
          <span>{PROFILE.statusPill}</span>
        </div>

        {/* Display Headline */}
        <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-6xl dark:text-[#FAFAFA]">
          {PROFILE.name}
        </h1>

        {/* Natural Human Bio */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-[#A1A1AA]">
          {PROFILE.bio}
        </p>

        {/* Minimal Links + Copy Email Pill */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-[#09090B] underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-[#09090B] dark:text-[#FAFAFA] dark:decoration-zinc-700 dark:hover:decoration-[#FAFAFA]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA]" />
            </a>

            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-[#09090B] underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-[#09090B] dark:text-[#FAFAFA] dark:decoration-zinc-700 dark:hover:decoration-[#FAFAFA]"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA]" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-[#09090B] underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-[#09090B] dark:text-[#FAFAFA] dark:decoration-zinc-700 dark:hover:decoration-[#FAFAFA]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA]" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-[#09090B] underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-[#09090B] dark:text-[#FAFAFA] dark:decoration-zinc-700 dark:hover:decoration-[#FAFAFA]"
            >
              <span>Resume.pdf</span>
              <ArrowDown className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-y-0.5 group-hover:text-[#09090B] dark:group-hover:text-[#FAFAFA]" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#F59E0B]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-zinc-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
