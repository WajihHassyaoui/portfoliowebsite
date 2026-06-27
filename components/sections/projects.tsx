"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Filter } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { TechBadge } from "@/components/ui/tech-badge";
import { projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS: Record<ProjectCategory | "all", string> = {
  all: "All",
  web: "Web",
  mobile: "Mobile",
  fullstack: "Full-Stack",
  devops: "DevOps",
  security: "Security",
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  const hasGithub = project.githubUrl && !project.githubUrl.startsWith("TODO");
  const hasLive = project.liveUrl && !project.liveUrl.startsWith("TODO");
  const hasTodos = project.technologies.includes("TODO") ||
    project.description.includes("TODO");

  return (
    <motion.article
      layout
      variants={CARD_VARIANTS}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={cn(
        "surface-depth relative rounded-lg border overflow-hidden",
        "border-zinc-200 dark:border-zinc-800",
        "bg-white dark:bg-zinc-900/60",
        "transition-all duration-300 group/card",
        "hover:border-[var(--accent)]/40 hover:shadow-[0_0_32px_-8px_var(--accent-subtle)]",
        featured && "flex flex-col md:flex-row",
      )}
    >
      {/* Image */}
      <div
        className={cn(
          "relative overflow-hidden bg-zinc-100 dark:bg-zinc-800",
          featured ? "md:w-2/5 h-48 md:h-auto" : "h-44 w-full",
          "flex items-center justify-center",
        )}
      >
        {/* TODO: replace placeholder with <Image> when screenshots are available */}
        <div className="flex flex-col items-center gap-2 opacity-30">
          <div className="text-4xl font-bold font-mono text-zinc-400 dark:text-zinc-600">
            {project.name.split(" ").map((w) => w[0]).join("").slice(0, 3)}
          </div>
          <p className="text-xs text-zinc-400 dark:text-zinc-600 font-mono">
            {project.year}
          </p>
        </div>

        {/* Status badge */}
        <div
          className={cn(
            "absolute top-3 left-3 px-2 py-0.5 rounded-md text-xs font-medium",
            project.status === "live" &&
              "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
            project.status === "in-progress" &&
              "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
            project.status === "archived" &&
              "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
          )}
        >
          {project.status === "in-progress" ? "In Progress" : project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3
            className={cn(
              "font-semibold text-zinc-900 dark:text-zinc-50 leading-tight",
              featured ? "text-xl" : "text-base",
            )}
          >
            {project.name}
          </h3>

          {/* Links */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 transition-colors"
              >
                <GitHubIcon size={16} />
              </a>
            )}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="text-zinc-400 hover:text-[var(--accent)] transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <p
          className={cn(
            "text-sm text-zinc-500 dark:text-zinc-400 mb-4 leading-relaxed flex-1",
            hasTodos && "italic",
          )}
        >
          {project.description}
        </p>

        <p className="text-xs text-zinc-400 dark:text-zinc-600 mb-3">
          Role:{" "}
          <span className="text-zinc-600 dark:text-zinc-300">{project.role}</span>
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 8).map((tech) => (
            <TechBadge key={tech} name={tech} size="sm" />
          ))}
          {project.technologies.length > 8 && (
            <span className="text-xs text-zinc-400 dark:text-zinc-600 self-center ml-1">
              +{project.technologies.length - 8} more
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as (
  | ProjectCategory
  | "all"
)[];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">("all");

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter(
    (p) =>
      !p.featured &&
      (activeFilter === "all" || p.category.includes(activeFilter)),
  );

  return (
    <section
      id="projects"
      className="relative py-24 lg:py-32 bg-white dark:bg-zinc-900/20"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Work"
          title="Featured Projects"
          description="Selected work across web, mobile, and full-stack development."
        />

        {/* Featured grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>

        {/* Other projects */}
        {others.length > 0 || projects.filter((p) => !p.featured).length > 0 ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                Other projects
              </h3>

              {/* Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter size={13} className="text-zinc-400" />
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={cn(
                      "px-3 py-1 rounded-md text-xs font-medium transition-colors",
                      activeFilter === cat
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700",
                    )}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {projects
                  .filter(
                    (p) =>
                      !p.featured &&
                      (activeFilter === "all" ||
                        p.category.includes(activeFilter)),
                  )
                  .map((p) => (
                    <ProjectCard key={p.id} project={p} />
                  ))}
              </AnimatePresence>
            </motion.div>
          </>
        ) : null}

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/WajihHassyaoui"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg",
              "border border-zinc-300 dark:border-zinc-700",
              "text-sm text-zinc-700 dark:text-zinc-300",
              "hover:border-[var(--accent)]/60 hover:text-[var(--accent)] dark:hover:text-[var(--accent)]",
              "transition-colors",
            )}
          >
            <GitHubIcon size={15} />
            View all on GitHub
            <ExternalLink size={12} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
