"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Smartphone,
  Cloud,
  Shield,
  Wrench,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { skillCategories, type SkillLevel } from "@/data/skills";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Monitor,
  Server,
  Database,
  Smartphone,
  Cloud,
  Shield,
  Wrench,
};

const LEVEL_COLORS: Record<SkillLevel, string> = {
  expert: "bg-[var(--accent)]",
  proficient: "bg-zinc-400 dark:bg-zinc-500",
  familiar: "bg-zinc-200 dark:bg-zinc-700",
};

const LEVEL_LABELS: Record<SkillLevel, string> = {
  expert: "Expert",
  proficient: "Proficient",
  familiar: "Familiar",
};

const LEVEL_DOT_SIZE: Record<SkillLevel, number> = {
  expert: 3,
  proficient: 2,
  familiar: 1,
};

function SkillPill({ name, level }: { name: string; level: SkillLevel }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 px-3 py-2 rounded-md",
        "bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60",
        "hover:border-[var(--accent)]/30 transition-colors group",
      )}
    >
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {name}
      </span>
      <div className="flex items-center gap-0.5 flex-shrink-0">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={cn(
              "w-1.5 h-1.5 rounded-full transition-colors",
              dot <= LEVEL_DOT_SIZE[level]
                ? LEVEL_COLORS[level]
                : "bg-zinc-200 dark:bg-zinc-700",
            )}
            title={LEVEL_LABELS[level]}
          />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({
  category,
  isActive,
  onClick,
}: {
  category: (typeof skillCategories)[number];
  isActive: boolean;
  onClick: () => void;
}) {
  const Icon = ICON_MAP[category.icon] ?? Monitor;

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-left transition-all",
        isActive
          ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700",
      )}
    >
      <Icon size={14} />
      {category.label}
    </button>
  );
}

export function Skills() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const displayedCategories =
    activeId === null
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeId);

  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Expertise"
          title="Technical Skills"
          description="Technologies I work with day-to-day and what I'm expanding into."
        />

        {/* Legend */}
        <div className="flex items-center gap-4 mb-8">
          {(["expert", "proficient", "familiar"] as SkillLevel[]).map((l) => (
            <div key={l} className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      dot <= LEVEL_DOT_SIZE[l]
                        ? LEVEL_COLORS[l]
                        : "bg-zinc-200 dark:bg-zinc-700",
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">
                {LEVEL_LABELS[l]}
              </span>
            </div>
          ))}
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveId(null)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
              activeId === null
                ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700",
            )}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isActive={activeId === cat.id}
              onClick={() =>
                setActiveId((prev) => (prev === cat.id ? null : cat.id))
              }
            />
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId ?? "all"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {displayedCategories.map((cat) => {
              const Icon = ICON_MAP[cat.icon] ?? Monitor;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className={cn(
                    "rounded-lg border p-4",
                    "border-zinc-200 dark:border-zinc-800",
                    "bg-white dark:bg-zinc-900/60",
                  )}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center">
                      <Icon size={14} className="text-[var(--accent)]" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {cat.label}
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {cat.skills.map((skill) => (
                      <SkillPill
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
