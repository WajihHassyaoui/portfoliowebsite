"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy, Award, Users, BookOpen } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { education, certifications } from "@/data/education";
import { cn } from "@/lib/utils";

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

export function Leadership() {
  return (
    <section
      id="leadership"
      className="relative py-24 lg:py-32 bg-white dark:bg-zinc-900/20"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Leadership & Education"
          description="Academic foundations, leadership roles, and ongoing learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Education — spanning two columns */}
          <motion.div
            custom={0}
            variants={ITEM_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="lg:col-span-2"
          >
            <div
              className={cn(
                "h-full p-6 rounded-lg border",
                "border-zinc-200 dark:border-zinc-800",
                "bg-white dark:bg-zinc-900/60",
              )}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center">
                  <GraduationCap size={16} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                  Education
                </h3>
              </div>

              {education.map((edu) => (
                <div key={edu.id} className="relative pl-5 border-l-2 border-[var(--accent)]/30">
                  <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-[var(--accent)]" />

                  <div className="mb-1">
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 text-base">
                      {edu.degree} — {edu.field}
                    </h4>
                    <p className="text-[var(--accent)] font-medium text-sm mt-0.5">
                      {edu.institution}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-400 dark:text-zinc-600 mb-3">
                    {edu.startYear.startsWith("TODO")
                      ? "Year TBC"
                      : edu.startYear}
                    {" – "}
                    {edu.current
                      ? "Present"
                      : edu.endYear.startsWith("TODO")
                        ? "Year TBC"
                        : edu.endYear}
                  </p>

                  {edu.description && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-3">
                      {edu.description}
                    </p>
                  )}

                  {edu.activities && edu.activities.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.activities.map((act) => (
                        <span
                          key={act}
                          className={cn(
                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs",
                            "bg-[var(--accent-subtle)] text-[var(--accent)]",
                            "border border-[var(--accent)]/20",
                          )}
                        >
                          <Trophy size={11} />
                          {act}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leadership card */}
          <motion.div
            custom={1}
            variants={ITEM_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            <div
              className={cn(
                "h-full p-6 rounded-lg border",
                "border-[var(--accent)]/20",
                "bg-white dark:bg-zinc-900/60",
                "shadow-[0_0_24px_-8px_var(--accent-subtle)]",
              )}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center">
                  <Users size={16} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
                  Leadership
                </h3>
              </div>

              <ul className="space-y-4">
                {[
                  {
                    icon: Trophy,
                    title: "Chess Club President",
                    sub: "ISTIC — Institut Supérieur des TIC",
                    desc: "Founded and led the student chess club, organizing tournaments and strategy events.",
                  },
                ].map(({ icon: Icon, title, sub, desc }) => (
                  <li key={title} className="flex gap-3">
                    <div className="mt-0.5 w-7 h-7 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className="text-[var(--accent)]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                        {title}
                      </p>
                      <p className="text-xs text-[var(--accent)] mb-1">{sub}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          custom={2}
          variants={ITEM_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center">
              <Award size={16} className="text-[var(--accent)]" />
            </div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
              Certifications
            </h3>
          </div>

          {certifications.length > 0 ? (
            <BentoGrid>
              {certifications.map((cert) => (
                <BentoCard key={cert.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <BookOpen size={16} className="text-[var(--accent)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-50 text-sm">
                        {cert.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {cert.issuer} · {cert.date}
                      </p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[var(--accent)] hover:underline mt-1 inline-block"
                        >
                          View credential →
                        </a>
                      )}
                    </div>
                  </div>
                </BentoCard>
              ))}
            </BentoGrid>
          ) : (
            <div
              className={cn(
                "flex items-center gap-3 p-4 rounded-lg border border-dashed",
                "border-zinc-300 dark:border-zinc-700",
                "text-sm text-zinc-400 dark:text-zinc-600 italic",
              )}
            >
              <Award size={15} className="opacity-50" />
              Certifications will be added here when verified.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
