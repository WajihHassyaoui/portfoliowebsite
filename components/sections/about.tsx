"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

function MetricCard({
  value,
  label,
  icon: Icon,
  index,
}: {
  value: string;
  label: string;
  icon: React.ElementType;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={CARD_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn(
        "surface-depth p-5 rounded-lg border border-zinc-200 dark:border-zinc-800",
        "bg-white dark:bg-zinc-900/60",
        "hover:border-[var(--accent)]/40 transition-colors",
      )}
    >
      <Icon size={18} className="text-[var(--accent)] mb-3" />
      <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
        {value}
      </p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">{label}</p>
    </motion.div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-white dark:bg-zinc-900/20"
    >
      {/* Subtle top border line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-start">
          {/* Left — biography */}
          <div>
            <SectionHeader
              eyebrow="About me"
              title="Building things that matter"
              description="A software engineer with a deep commitment to quality, scalability, and team excellence."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] }}
              className="space-y-4 text-zinc-600 dark:text-zinc-400 text-base leading-[1.75]"
            >
              {personal.bio.long.trim().split("\n\n").map((para, i) => (
                <p key={i}>{para.trim()}</p>
              ))}
            </motion.div>

            {/* Info chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {[
                { icon: MapPin, label: personal.locationDisplay },
                { icon: Briefcase, label: "Freelance Full-Stack Developer" },
                {
                  icon: GraduationCap,
                  label: "Software Engineering, ISTIC",
                },
                { icon: Code2, label: "Full-Stack Developer" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full",
                    "border border-zinc-200 dark:border-zinc-800",
                    "bg-zinc-50 dark:bg-zinc-900",
                    "text-sm text-zinc-600 dark:text-zinc-400",
                  )}
                >
                  <Icon size={13} className="text-[var(--accent)]" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — metrics grid */}
          <div className="grid grid-cols-2 gap-3 w-full lg:w-80">
            {personal.metrics.map((m, i) => (
              <MetricCard
                key={m.label}
                value={m.verified ? m.value : "—"}
                label={m.label}
                icon={[Code2, Briefcase, GraduationCap, MapPin][i % 4]}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Bottom bento — current focus areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <BentoGrid>
            <BentoCard span="one-third" className="p-6">
              <p className="text-xs font-mono text-[var(--accent)] mb-2 tracking-widest">
                WORKING AS
              </p>
              <p className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                Independent / Freelance
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Full-Stack Developer for web and mobile client projects
              </p>
            </BentoCard>

            <BentoCard span="one-third" className="p-6">
              <p className="text-xs font-mono text-[var(--accent)] mb-2 tracking-widest">
                INTERESTED IN
              </p>
              <p className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                System Design & Cloud
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                AWS, distributed systems, and scalable architecture.
              </p>
            </BentoCard>

            <BentoCard span="one-third" className="p-6">
              <p className="text-xs font-mono text-[var(--accent)] mb-2 tracking-widest">
                OUTSIDE OF CODE
              </p>
              <p className="font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                Chess Club President
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Strategic thinking as ISTIC Chess Club President.
              </p>
            </BentoCard>
          </BentoGrid>
        </motion.div>
      </div>
    </section>
  );
}
