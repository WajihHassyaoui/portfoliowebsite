"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { AvailabilityBadge } from "@/components/ui/availability-badge";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import portrait from "@/app/assets/wajih-portrait.png";

const EASE: readonly [number, number, number, number] = [
  0.21, 0.47, 0.32, 0.98,
];

function Spotlight() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -inset-px"
        style={{
          background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, var(--spotlight-from), var(--spotlight-to))`,
        }}
      />
    </div>
  );
}

const CONTAINER_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
} as const;

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: EASE },
  },
} as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitRotateX = useTransform(scrollYProgress, [0, 0.7, 1], [0, 6, 12]);
  const portraitRotateY = useTransform(scrollYProgress, [0, 0.7, 1], [0, -4, -9]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-zinc-50/40 to-zinc-50 dark:via-zinc-950/40 dark:to-zinc-950"
        aria-hidden="true"
      />
      <Spotlight />

      <motion.div
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="visible"
        className="relative z-10 grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-4 pb-24 pt-32 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-8"
      >
        <div>
          <motion.div
            variants={ITEM_VARIANTS}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <AvailabilityBadge
              status={personal.availabilityStatus}
              label={personal.availability}
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Tunis / Remote
            </span>
          </motion.div>

          <motion.p
            variants={ITEM_VARIANTS}
            className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
          >
            Full-stack engineering portfolio
          </motion.p>

          <motion.h1
            variants={ITEM_VARIANTS}
            className="mb-5 text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-zinc-900 dark:text-zinc-50 sm:text-6xl lg:text-7xl"
          >
            Wajih
            <br />
            Hassyaoui<span className="text-[var(--accent)]">.</span>
          </motion.h1>

          <motion.p
            variants={ITEM_VARIANTS}
            className="mb-5 font-mono text-lg font-semibold tracking-tight text-zinc-700 dark:text-zinc-200 sm:text-xl"
          >
            {personal.tagline}
          </motion.p>

          <motion.p
            variants={ITEM_VARIANTS}
            className="mb-9 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            {personal.bio.short}
          </motion.p>

          <motion.div
            variants={ITEM_VARIANTS}
            className="mb-9 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollTo("projects")}
              className={cn(
                "surface-depth inline-flex items-center gap-2 rounded-lg px-5 py-3",
                "bg-[var(--accent)] text-sm font-semibold text-[var(--accent-contrast)]",
                "transition-[opacity,box-shadow] duration-200 hover:opacity-90",
                "focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
              )}
            >
              Explore selected work
              <ArrowDown size={14} aria-hidden="true" />
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-5 py-3",
                "border border-zinc-300 bg-white/70 dark:border-zinc-700 dark:bg-zinc-900/60",
                "text-sm font-semibold text-zinc-700 dark:text-zinc-200",
                "transition-[border-color,color,background-color] duration-200",
                "hover:border-[var(--accent)]/60 hover:text-[var(--accent)]",
              )}
            >
              Start a conversation
            </button>
          </motion.div>

          <motion.div variants={ITEM_VARIANTS} className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
              <ExternalLink size={11} className="opacity-50" aria-hidden="true" />
            </a>
            <span
              className="h-4 w-px bg-zinc-300 dark:bg-zinc-700"
              aria-hidden="true"
            />
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
              <ExternalLink size={11} className="opacity-50" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-md [perspective:1400px]">
          <div
            className="absolute inset-4 translate-x-5 translate-y-5 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent-subtle)]"
            style={{ transform: "translateZ(-45px)" }}
            aria-hidden="true"
          />
          <motion.aside
            variants={ITEM_VARIANTS}
            aria-label="Portrait of Wajih Hassyaoui"
            style={{
              rotateX: shouldReduceMotion ? 0 : portraitRotateX,
              rotateY: shouldReduceMotion ? 0 : portraitRotateY,
              y: shouldReduceMotion ? 0 : portraitY,
              scale: shouldReduceMotion ? 1 : portraitScale,
              transformStyle: "preserve-3d",
            }}
            className="surface-depth relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900 will-change-transform dark:border-zinc-700"
          >
            <Image
              src={portrait}
              alt="Wajih Hassyaoui, freelance full-stack developer"
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover object-[72%_center]"
            />

            <div
              className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
              aria-hidden="true"
            />

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-[var(--accent)]" />
              Available for work
            </div>

            <div
              className="absolute right-4 top-4 rounded-md border border-white/15 bg-zinc-950/60 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-white/80 backdrop-blur-md"
              aria-hidden="true"
            >
              PORTRAIT_01
            </div>

            <div
              className="absolute inset-x-0 bottom-0 p-5 sm:p-6"
              style={{ transform: "translateZ(35px)" }}
            >
              <p className="font-mono text-lg font-bold text-white">
                Wajih Hassyaoui
              </p>
              <p className="mt-1 text-sm text-zinc-300">
                Freelance Full-Stack Developer
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["3+ years", "10+ projects", "Tunis · Remote"].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-white/80 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:flex dark:text-zinc-600"
        aria-hidden="true"
      >
        Scroll to explore
        <ArrowDown size={13} />
      </motion.div>
    </section>
  );
}
