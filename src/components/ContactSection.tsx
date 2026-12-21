"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/profile";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ToastState {
  type: "success" | "error";
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copied, setCopied] = useState(false);

  function showToast(next: ToastState) {
    setToast(next);
    window.setTimeout(() => {
      setToast((current) =>
        current?.message === next.message ? null : current
      );
    }, 5000);
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Enter at least 2 characters.";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Enter at least 10 characters.";
    } else if (message.trim().length > 5000) {
      nextErrors.message = "Maximum 5000 characters.";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        success?: boolean;
      };

      if (!response.ok) {
        showToast({
          type: "error",
          message:
            payload.error ||
            "Could not send your message right now. Please try again later.",
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      showToast({
        type: "success",
        message: "Message sent. Thanks for reaching out.",
      });
    } catch {
      showToast({
        type: "error",
        message: "Network error while sending message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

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
    <footer
      id="contact"
      className="border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                03 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-3xl dark:text-[#FAFAFA]">
                Get in touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                Open to discussing Java backend projects, DSA problem solving,
                self-hosted n8n workflows, or internship roles.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" />
                      <span className="truncate max-w-[230px]">
                        {PROFILE.email}
                      </span>
                    </>
                  )}
                </button>
                <a
                  href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-600 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
                >
                  <span>Gmail</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-[#A1A1AA]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <span>Resume.pdf</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <p className="mt-10 font-mono text-[11px] text-zinc-500 lg:mt-0 dark:text-zinc-500">
              © {new Date().getFullYear()} {PROFILE.name} · B.Tech CSE, BIT Mesra
            </p>
          </motion.div>

          {/* Right Column: Minimalist Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-zinc-800/80 dark:bg-[#111114]"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-[#09090B] placeholder:text-zinc-400 transition-colors focus:border-zinc-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 dark:focus:border-zinc-500"
                />
                {errors.name && (
                  <p className="mt-1 font-mono text-[11px] text-amber-600 dark:text-[#F59E0B]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-[#09090B] placeholder:text-zinc-400 transition-colors focus:border-zinc-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 dark:focus:border-zinc-500"
                />
                {errors.email && (
                  <p className="mt-1 font-mono text-[11px] text-amber-600 dark:text-[#F59E0B]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Write a brief message..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-zinc-400 transition-colors focus:border-zinc-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-zinc-600 dark:focus:border-zinc-500"
              />
              {errors.message && (
                <p className="mt-1 font-mono text-[11px] text-amber-600 dark:text-[#F59E0B]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                via /api/contact (Resend)
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#09090B] px-4 py-2 text-sm font-medium text-[#FAFAFA] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#09090B]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Sending</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>

      {/* Minimal Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-[#09090B] shadow-lg sm:right-6 sm:bottom-6 dark:border-zinc-800 dark:bg-[#111114] dark:text-[#FAFAFA]"
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
            )}
            <p className="leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-auto cursor-pointer rounded p-0.5 text-zinc-400 hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
