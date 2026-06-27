const GITHUB_API = "https://api.github.com";
const USERNAME = "WajihHassyaoui";

export type GitHubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  location: string | null;
  company: string | null;
  blog: string | null;
};

export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  fork: boolean;
  homepage: string | null;
};

type FetchResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; rateLimited: boolean };

async function githubFetch<T>(path: string): Promise<FetchResult<T>> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(`${GITHUB_API}${path}`, {
      headers,
      next: { revalidate: 3600 }, // ISR — revalidate every hour
    });

    if (res.status === 403 || res.status === 429) {
      return { ok: false, error: "GitHub API rate limit reached.", rateLimited: true };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: `GitHub API error: ${res.status} ${res.statusText}`,
        rateLimited: false,
      };
    }

    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error",
      rateLimited: false,
    };
  }
}

export async function getGitHubProfile(): Promise<FetchResult<GitHubProfile>> {
  return githubFetch<GitHubProfile>(`/users/${USERNAME}`);
}

export async function getGitHubRepos(): Promise<FetchResult<GitHubRepo[]>> {
  return githubFetch<GitHubRepo[]>(
    `/users/${USERNAME}/repos?sort=updated&per_page=12&type=public`,
  );
}

export function formatRepoDate(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 30) return `${diffDays}d ago`;
  if (diffDays < 365)
    return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

// Language color map (common languages)
export const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  Java: "#ed8b00",
  Dart: "#00b4ab",
  "C#": "#239120",
  "C++": "#f34b7d",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Go: "#00ADD8",
  Rust: "#dea584",
  Swift: "#F05138",
};
