"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const { toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    function handleScrollEdge() {
      const scrollBottom =
        window.innerHeight + Math.round(window.scrollY) >=
        document.documentElement.scrollHeight - 40;
      if (scrollBottom) {
        setActiveSection("contact");
      } else if (window.scrollY < 80) {
        setActiveSection("about");
      }
    }

    window.addEventListener("scroll", handleScrollEdge, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollEdge);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-[#FAFAFA]/85 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-[#09090B]/85">
      {/* Razor-thin 1px scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-px w-full origin-left bg-[#09090B] dark:bg-[#FAFAFA]"
      />

      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#about"
          className="text-sm font-semibold tracking-tight text-[#09090B] transition-opacity hover:opacity-75 dark:text-[#FAFAFA]"
        >
          Lakshya Netam
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden sm:block">
            <ul className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`text-sm transition-colors duration-150 ${
                        isActive
                          ? "font-medium text-[#09090B] dark:text-[#FAFAFA]"
                          : "text-zinc-500 hover:text-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-[#09090B] dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-[#FAFAFA]"
            >
              <Sun className="hidden h-3.5 w-3.5 dark:block" />
              <Moon className="block h-3.5 w-3.5 dark:hidden" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 sm:hidden dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-400"
            >
              {mobileOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-zinc-200 bg-[#FAFAFA] sm:hidden dark:border-zinc-800/80 dark:bg-[#09090B]"
          >
            <ul className="mx-auto flex max-w-5xl flex-col px-5 py-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block border-b border-zinc-100 py-2.5 text-sm last:border-b-0 dark:border-zinc-900 ${
                        isActive
                          ? "font-medium text-[#09090B] dark:text-[#FAFAFA]"
                          : "text-zinc-500 dark:text-[#A1A1AA]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
