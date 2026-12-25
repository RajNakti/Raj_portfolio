import type { Config } from '@netlify/functions';

const GITHUB_USER = 'RajNakti';

interface RepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

interface CacheState {
  etag: string | null;
  fetchedAt: number;
  payload: unknown;
}

// Warm-instance cache + ETag support so 304 responses don't burn GitHub quota
const cache: CacheState = { etag: null, fetchedAt: 0, payload: null };
const TTL_MS = 1000 * 60 * 30; // 30 minutes

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (cache.payload && Date.now() - cache.fetchedAt < TTL_MS) {
    return new Response(JSON.stringify(cache.payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'raj-nakti-portfolio',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  if (cache.etag) {
    headers['If-None-Match'] = cache.etag;
  }

  try {
    const repoRes = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=12`,
      { headers }
    );

    if (repoRes.status === 304 && cache.payload) {
      cache.fetchedAt = Date.now();
      return new Response(JSON.stringify(cache.payload), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
        },
      });
    }

    if (!repoRes.ok) {
      return new Response(JSON.stringify({ error: 'GitHub API unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const repos = (await repoRes.json()) as RepoSummary[];
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'raj-nakti-portfolio',
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
    });

    const user = userRes.ok
      ? ((await userRes.json()) as { public_repos: number; followers: number })
      : null;

    const languageCounts: Record<string, number> = {};
    for (const r of repos) {
      if (r.language) {
        languageCounts[r.language] = (languageCounts[r.language] ?? 0) + 1;
      }
    }

    const languages = Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));

    const payload = {
      username: GITHUB_USER,
      publicRepos: user?.public_repos ?? repos.length,
      followers: user?.followers ?? null,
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
    };

    cache.etag = repoRes.headers.get('ETag');
    cache.fetchedAt = Date.now();
    cache.payload = payload;

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to reach GitHub' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export const config: Config = {
  path: '/api/github',
};
