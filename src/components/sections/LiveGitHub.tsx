import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GithubIcon } from '@/components/ui/BrandIcons';

interface RepoData {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
}

interface GithubPayload {
  username: string;
  publicRepos: number;
  followers: number | null;
  languages: { name: string; count: number }[];
  repos: RepoData[];
  fetchedAt: string;
}

function formatRelative(iso: string): string {
  const diffDays = Math.max(
    0,
    Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24))
  );
  if (diffDays === 0) return 'today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  const months = Math.floor(diffDays / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function LiveGitHub() {
  const [data, setData] = useState<GithubPayload | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // 1. Prefer server-cached Netlify Function (/api/github)
      try {
        const res = await fetch('/api/github');
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
          const json = (await res.json()) as GithubPayload;
          if (!cancelled) setData(json);
          return;
        }
      } catch {
        /* fall through to direct public GitHub API for local vite dev */
      }

      // 2. Fallback for local `vite dev` without Netlify CLI
      try {
        const res = await fetch(
          'https://api.github.com/users/RajNakti/repos?sort=pushed&per_page=12',
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) throw new Error('rate limited');
        const repos = (await res.json()) as Array<{
          name: string;
          description: string | null;
          html_url: string;
          language: string | null;
          stargazers_count: number;
          forks_count: number;
          pushed_at: string;
        }>;
        const langMap: Record<string, number> = {};
        for (const r of repos) {
          if (r.language) langMap[r.language] = (langMap[r.language] ?? 0) + 1;
        }
        const languages = Object.entries(langMap)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({ name, count }));

        if (!cancelled) {
          setData({
            username: 'RajNakti',
            publicRepos: repos.length,
            followers: null,
            languages,
            repos: repos.slice(0, 6).map((r) => ({
              name: r.name,
              description: r.description,
              url: r.html_url,
              language: r.language,
              stars: r.stargazers_count,
              forks: r.forks_count,
              pushedAt: r.pushed_at,
            })),
            fetchedAt: new Date().toISOString(),
          });
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalLangCount =
    data?.languages.reduce((acc, item) => acc + item.count, 0) || 1;

  return (
    <section id="github" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Live Activity"
          title="Recent GitHub repositories"
          description="Pulled live from GitHub (cached via Netlify Function with ETag conditional requests in production)."
          action={
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-xs font-medium text-ink hover:bg-surface-muted"
            >
              <GithubIcon className="h-4 w-4" />
              @RajNakti
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          }
        />

        {error ? (
          <div className="studio-card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-ink-secondary">
              Live GitHub feed is temporarily unavailable (rate limit or offline). Visit GitHub directly to browse public repositories.
            </p>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg"
            >
              Open GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : !data ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="studio-card h-36 animate-pulse bg-surface-muted/60 p-5"
                aria-hidden="true"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Compact real telemetry & language breakdown bar */}
            {data.languages.length > 0 ? (
              <div className="studio-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-6 font-mono text-xs">
                  <div>
                    <span className="text-ink-muted">Public repos </span>
                    <span className="font-semibold text-ink tabular-nums">
                      {data.publicRepos}
                    </span>
                  </div>
                  {data.followers !== null ? (
                    <div>
                      <span className="text-ink-muted">Followers </span>
                      <span className="font-semibold text-ink tabular-nums">
                        {data.followers}
                      </span>
                    </div>
                  ) : null}
                  <div className="hidden items-center gap-1.5 text-signal sm:inline-flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    Live synced
                  </div>
                </div>

                <div className="w-full max-w-md space-y-2">
                  <div className="flex h-2 overflow-hidden rounded-full bg-surface-muted">
                    {data.languages.map((lang, idx) => (
                      <div
                        key={lang.name}
                        title={`${lang.name}: ${lang.count} repo(s)`}
                        style={{
                          width: `${(lang.count / totalLangCount) * 100}%`,
                          opacity: Math.max(0.35, 1 - idx * 0.14),
                        }}
                        className={idx % 2 === 0 ? 'bg-accent' : 'bg-signal'}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-ink-muted">
                    {data.languages.map((lang) => (
                      <span key={lang.name} className="tabular-nums">
                        {lang.name} ({lang.count})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card flex flex-col justify-between p-5 transition-colors hover:bg-surface-muted/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-mono text-sm font-semibold text-ink">
                        {repo.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-ink-muted"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-ink-muted tabular-nums">
                    <div className="flex items-center gap-3">
                      {repo.language ? (
                        <span className="text-accent">{repo.language}</span>
                      ) : null}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks}
                      </span>
                    </div>
                    <span>{formatRelative(repo.pushedAt)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
