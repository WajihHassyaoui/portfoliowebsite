"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TechBadge } from "@/components/ui/tech-badge";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const isCurrent = exp.current;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number],
      }}
      className="relative pl-8 sm:pl-12"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 flex flex-col items-center">
        <div
          className={cn(
            "w-3 h-3 rounded-full border-2 z-10",
            isCurrent
              ? "bg-[var(--accent)] border-[var(--accent)]"
              : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-600",
          )}
        />
      </div>

      {/* Card */}
      <div
        className={cn(
          "surface-depth p-5 sm:p-6 rounded-lg border transition-all duration-300",
          "bg-white dark:bg-zinc-900/60",
          isCurrent
            ? "border-[var(--accent)]/30 shadow-[0_0_24px_-8px_var(--accent-subtle)]"
            : "border-zinc-200 dark:border-zinc-800",
          "hover:border-[var(--accent)]/30",
        )}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 text-lg leading-tight">
                {exp.role}
              </h3>
              {isCurrent && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)]">
                  Current
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              {exp.companyUrl ? (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                >
                  <Briefcase size={13} />
                  {exp.company}
                  <ExternalLink size={11} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300">
                  <Briefcase size={13} />
                  {exp.company}
                </span>
              )}

              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin size={12} />
                {exp.location.startsWith("TODO")
                  ? "Location TBC"
                  : exp.location}
              </span>

              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Calendar size={12} />
                {exp.startDate.startsWith("TODO")
                  ? "Present"
                  : `${exp.startDate} – ${exp.endDate}`}
              </span>
            </div>
          </div>

          <span className="text-xs px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400">
            {exp.type}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
          {exp.description}
        </p>

        {/* Responsibilities */}
        {exp.responsibilities.length > 0 && (
          <ul className="space-y-1.5 mb-4">
            {exp.responsibilities.map((r, i) => (
              <li
                key={i}
                className={cn(
                  "flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400",
                  r.startsWith("TODO") && "opacity-40 italic",
                )}
              >
                <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        {exp.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            {exp.technologies.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career"
          title="Freelance Experience"
          description="Independent client work across full-stack web and mobile development."
        />

        {/* Timeline */}
        <div className="relative space-y-8">
          {/* Vertical line */}
          <div className="absolute left-[5px] sm:left-[5px] top-2 bottom-2 w-px bg-zinc-200 dark:bg-zinc-800" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}

          {/* Timeline end dot */}
          <div className="absolute left-0 bottom-0 w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Note about TODO fields */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-xs text-zinc-400 dark:text-zinc-600 italic"
        >
          * Some fields are marked TODO and will be updated with verified
          information.
        </motion.p>
      </div>
    </section>
  );
}
