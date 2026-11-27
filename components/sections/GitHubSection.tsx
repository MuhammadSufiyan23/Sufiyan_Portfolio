import { Github, Star, GitFork, ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { fetchGitHubProfile, fetchGitHubRepos } from "@/lib/github";
import { socialLinks } from "@/data/navigation";
import { formatDate } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";

function FallbackRepos() {
  return socialLinks
    .find((s) => s.label === "GitHub")
    ?.username?.replace(/^@/, "");
}

export async function GitHubSection() {
  const username =
    process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
    FallbackRepos() ||
    "";

  let profile = null;
  let repos: Awaited<ReturnType<typeof fetchGitHubRepos>> = [];

  if (username && !username.startsWith("your-")) {
    [profile, repos] = await Promise.all([
      fetchGitHubProfile(username),
      fetchGitHubRepos(username, 6),
    ]);
  }

  const hasData = !!profile && repos.length > 0;

  return (
    <Section id="github">
      <div className="container-wide">
        <SectionHeader
          eyebrow="GitHub"
          title="Recent public work."
          description="A live view of recent repositories, powered by the GitHub API. Falls back gracefully when API access is unavailable."
        />

        {!username || username.startsWith("your-") ? (
          <EmptyState
            message="Add your GitHub username to NEXT_PUBLIC_GITHUB_USERNAME to display live repositories here."
          />
        ) : !hasData ? (
          <EmptyState
            message={`Couldn't reach the GitHub API for "${username}" right now. The site is still fully functional — try again later.`}
          />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card/40 p-4 sm:p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/60 text-accent">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {profile!.name ?? profile!.login}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  @{profile!.login} · {profile!.public_repos} public repositories
                </p>
              </div>
              <a
                href={profile!.html_url}
                target="_blank"
                rel="noreferrer noopener"
                className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-secondary"
              >
                View profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((r) => (
                <li
                  key={r.id}
                  className="rounded-xl border border-border bg-card/50 p-4 transition hover:border-foreground/20"
                >
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="block focus-visible:outline-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-foreground">
                        {r.name}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {formatDate(r.updated_at)}
                      </span>
                    </div>
                    {r.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                        {r.description}
                      </p>
                    )}
                    <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                      {r.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {r.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" /> {r.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" /> {r.forks_count}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Section>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/30 px-6 py-12 text-center">
      <Github className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden />
      <p className="mt-3 max-w-md text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

export function GitHubSectionSkeleton() {
  return (
    <Section id="github">
      <div className="container-wide">
        <SectionHeader
          eyebrow="GitHub"
          title="Recent public work."
          description="A live view of recent repositories, powered by the GitHub API."
        />
        <Skeleton className="h-20 w-full" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      </div>
    </Section>
  );
}
