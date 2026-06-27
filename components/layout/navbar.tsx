"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";

/* ──────────────────────────────────────────
   Active section tracking via IntersectionObserver
   ────────────────────────────────────────── */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [ids]);

  return active;
}

/* ──────────────────────────────────────────
   Theme toggle button
   ────────────────────────────────────────── */
function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <div className="w-8 h-8" />;

  const isDark = resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative w-8 h-8 rounded-md flex items-center justify-center",
        "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
        "hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ scale: 0.7, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.7, opacity: 0, rotate: 20 }}
          transition={{ duration: 0.15 }}
          className="absolute"
        >
          {isDark ? <Moon size={15} /> : <Sun size={15} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ──────────────────────────────────────────
   Main Navbar — Tubelight pattern
   ────────────────────────────────────────── */
export function Navbar() {
  const sectionIds = navItems.map((n) => n.sectionId);
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollTo = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop floating navbar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none",
        )}
      >
        <nav
          className={cn(
            "pointer-events-auto w-full max-w-6xl",
            "flex items-center justify-between gap-4",
            "px-4 py-2.5 rounded-xl",
            "border backdrop-blur-md transition-all duration-300",
            scrolled
              ? "bg-white/90 dark:bg-zinc-900/90 border-zinc-200/80 dark:border-zinc-800/80 shadow-lg shadow-black/5 dark:shadow-black/20"
              : "bg-white/70 dark:bg-zinc-900/70 border-zinc-200/50 dark:border-zinc-800/50",
          )}
        >
          {/* Logo / Monogram */}
          <Link
            href="/"
            className="flex items-center gap-2 group flex-shrink-0"
            aria-label="Wajih Hassyaoui — Home"
          >
            <div
              className={cn(
                "w-7 h-7 rounded-md flex items-center justify-center",
                "bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-xs",
                "group-hover:scale-105 transition-transform",
              )}
            >
              WH
            </div>
            <span className="hidden sm:block text-sm font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
              Wajih
            </span>
          </Link>

          {/* Desktop nav items with tubelight indicator */}
          <div className="hidden md:flex items-center gap-1 relative">
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  onClick={() => scrollTo(item.sectionId)}
                  className={cn(
                    "relative px-3 py-1.5 text-sm rounded-md transition-colors duration-200",
                    "focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1",
                    isActive
                      ? "text-zinc-900 dark:text-zinc-50"
                      : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200",
                  )}
                >
                  {/* Tubelight glow pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        "absolute inset-0 rounded-md",
                        "bg-zinc-100 dark:bg-zinc-800",
                        "nav-pill-glow",
                      )}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.4,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a
              href={personal.cvUrl}
              download
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md",
                "text-xs font-medium text-zinc-700 dark:text-zinc-300",
                "border border-zinc-200 dark:border-zinc-700",
                "hover:border-[var(--accent)]/60 hover:text-[var(--accent)] dark:hover:text-[var(--accent)]",
                "transition-colors",
              )}
            >
              <Download size={12} />
              CV
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={cn(
                "md:hidden w-8 h-8 rounded-md flex items-center justify-center",
                "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
                "hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors",
              )}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={cn(
                "fixed top-[4.5rem] inset-x-4 z-50 rounded-xl md:hidden",
                "bg-white dark:bg-zinc-900",
                "border border-zinc-200 dark:border-zinc-800",
                "shadow-xl shadow-black/10",
                "p-3",
              )}
            >
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <button
                      key={item.sectionId}
                      onClick={() => scrollTo(item.sectionId)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left w-full",
                        "transition-colors",
                        isActive
                          ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 font-medium"
                          : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                      )}
                    >
                      {isActive && (
                        <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                      )}
                      {item.label}
                    </button>
                  );
                })}

                <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-1" />

                <a
                  href={personal.cvUrl}
                  download
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <Download size={13} />
                  Download CV
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
