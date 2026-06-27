"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE: readonly [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-mono text-xs text-[var(--accent)] tracking-[0.15em] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-zinc-500 dark:text-zinc-400 text-base max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
