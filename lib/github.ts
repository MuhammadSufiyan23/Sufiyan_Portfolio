/**
 * GitHub API helpers.
 * Uses GITHUB_TOKEN if present (raises rate limit) but gracefully degrades
 * to public anonymous access otherwise.
 */
export interface GhRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  updated_at: string;
}

export interface GhProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

const GH_API = "https://api.github.com";

function authHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return token
    ? { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
    : { Accept: "application/vnd.github+json" };
}

export async function fetchGitHubProfile(username: string): Promise<GhProfile | null> {
  if (!username || username.startsWith("your-")) return null;
  try {
    const res = await fetch(`${GH_API}/users/${username}`, {
      headers: authHeaders(),
      next: { revalidate: 60 * 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as GhProfile;
  } catch {
    return null;
  }
}

export async function fetchGitHubRepos(username: string, perPage = 6): Promise<GhRepo[]> {
  if (!username || username.startsWith("your-")) return [];
  try {
    const res = await fetch(
      `${GH_API}/users/${username}/repos?per_page=${perPage}&sort=updated`,
      { headers: authHeaders(), next: { revalidate: 60 * 30 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as GhRepo[];
    return data.filter((r) => !r.fork);
  } catch {
    return [];
  }
}
