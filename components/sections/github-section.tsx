import { Suspense } from "react";
import { Star, GitFork, Clock, ExternalLink, AlertCircle } from "lucide-react";
import {
  getGitHubProfile,
  getGitHubRepos,
  formatRepoDate,
  LANG_COLORS,
  type GitHubRepo,
} from "@/lib/github";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────
   Repo card
   ────────────────────────────────────────── */
function RepoCard({ repo }: { repo: GitHubRepo }) {
  const langColor = repo.language ? LANG_COLORS[repo.language] : undefined;

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "block p-4 rounded-lg border transition-all duration-200 group",
        "border-zinc-200 dark:border-zinc-800",
        "bg-white dark:bg-zinc-900/60",
        "hover:border-[var(--accent)]/40",
        "hover:shadow-[0_0_20px_-4px_var(--accent-subtle)]",
        "focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-[var(--accent)] transition-colors truncate">
          {repo.name}
        </h4>
        <ExternalLink
          size={13}
          className="flex-shrink-0 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </div>

      {repo.description && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3 line-clamp-2 leading-relaxed">
          {repo.description}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-600">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: langColor ?? "#888" }}
            />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-0.5">
            <Star size={11} />
            {repo.stargazers_count}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="flex items-center gap-0.5">
            <GitFork size={11} />
            {repo.forks_count}
          </span>
        )}
        <span className="flex items-center gap-0.5 ml-auto">
          <Clock size={11} />
          {formatRepoDate(repo.updated_at)}
        </span>
      </div>
    </a>
  );
}

/* ──────────────────────────────────────────
   Stats card
   ────────────────────────────────────────── */
function StatBadge({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 tabular-nums">
        {value}
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{label}</p>
    </div>
  );
}

/* ──────────────────────────────────────────
   Main async data component
   ────────────────────────────────────────── */
async function GitHubData() {
  const [profileResult, reposResult] = await Promise.all([
    getGitHubProfile(),
    getGitHubRepos(),
  ]);

  const isRateLimited =
    (!profileResult.ok && profileResult.rateLimited) ||
    (!reposResult.ok && reposResult.rateLimited);

  if (isRateLimited) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-lg border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10 text-sm text-amber-700 dark:text-amber-400">
        <AlertCircle size={16} className="flex-shrink-0" />
        <span>
          GitHub API rate limit reached. Data will load once the limit resets.{" "}
          <a
            href="https://github.com/WajihHassyaoui"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            View profile on GitHub
          </a>
        </span>
      </div>
    );
  }

  const profile = profileResult.ok ? profileResult.data : null;
  const repos = reposResult.ok
    ? reposResult.data.filter((r) => !r.fork).slice(0, 8)
    : [];

  return (
    <div className="space-y-8">
      {/* Profile summary */}
      {profile && (
        <div
          className={cn(
            "flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-lg",
            "border border-zinc-200 dark:border-zinc-800",
            "bg-white dark:bg-zinc-900/60",
          )}
        >
          <div className="w-14 h-14 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex-shrink-0 ring-2 ring-zinc-200 dark:ring-zinc-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar_url}
              alt={`${profile.login} avatar`}
              width={56}
              height={56}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
              {profile.name ?? profile.login}
            </h3>
            {profile.bio && (
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-2">
                {profile.bio}
              </p>
            )}
          </div>

          <div className="flex items-center gap-6 sm:gap-8 flex-shrink-0">
            <StatBadge value={profile.public_repos} label="Repos" />
            <StatBadge value={profile.followers} label="Followers" />
            <StatBadge value={profile.following} label="Following" />
          </div>
        </div>
      )}

      {/* Repos */}
      {repos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : !reposResult.ok ? (
        <div className="flex items-center gap-3 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-500">
          <AlertCircle size={16} />
          Could not load repositories. {reposResult.error}
        </div>
      ) : null}

      {/* Link to full profile */}
      <div className="text-center">
        <a
          href="https://github.com/WajihHassyaoui"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm",
            "border border-zinc-300 dark:border-zinc-700",
            "text-zinc-700 dark:text-zinc-300",
            "hover:border-[var(--accent)]/60 hover:text-[var(--accent)]",
            "transition-colors",
          )}
        >
          View complete GitHub profile
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   Loading skeleton
   ────────────────────────────────────────── */
function GitHubSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-24 rounded-lg bg-zinc-100 dark:bg-zinc-800" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-lg bg-zinc-100 dark:bg-zinc-800"
          />
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   Section wrapper (Server Component)
   ────────────────────────────────────────── */
export function GitHubSection() {
  return (
    <section
      id="github"
      className="relative py-24 lg:py-32 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Open Source"
          title="GitHub Activity"
          description="Public repositories and contributions — the code behind the work."
        />

        <Suspense fallback={<GitHubSkeleton />}>
          <GitHubData />
        </Suspense>
      </div>
    </section>
  );
}
