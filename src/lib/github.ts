import { site } from "@/data/site";

export const USER = site.socials.github.split("/").pop()!;
export const API = "https://api.github.com";

/** Six hours: fresh enough to feel live, far under the anonymous rate limit. */
export const REVALIDATE = 21_600;

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  languages_url: string;
};

export type GithubSnapshot = {
  user: string;
  profileUrl: string;
  repoCount: number;
  totalBytes: number;
  /** Share of each language across every public repo, biggest first. */
  languages: { name: string; bytes: number; share: number }[];
  /** Most recently pushed repos. */
  recent: { name: string; url: string; language: string | null; pushedAt: string }[];
};

export function headers(): HeadersInit {
  // Anonymous works fine (60 req/h). A token raises it to 5000/h and is worth
  // setting on Vercel, where the outbound IP is shared with other projects.
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * Reads the real state of the public GitHub account at build/revalidate time.
 *
 * Returns null on any failure - rate limit, outage, network - and the section
 * simply doesn't render. Better a missing section than invented numbers on a
 * page whose whole argument is that the details are real.
 */
export async function getGithubSnapshot(): Promise<GithubSnapshot | null> {
  try {
    const response = await fetch(
      `${API}/users/${USER}/repos?per_page=100&sort=pushed`,
      { headers: headers(), next: { revalidate: REVALIDATE } },
    );
    if (!response.ok) return null;

    const repos: Repo[] = (await response.json()).filter((r: Repo) => !r.fork);
    if (!repos.length) return null;

    // One request per repo - small and cached, but bail out rather than
    // half-report if the limit is hit partway through.
    const perRepo = await Promise.all(
      repos.map(async (repo) => {
        const res = await fetch(repo.languages_url, {
          headers: headers(),
          next: { revalidate: REVALIDATE },
        });
        return res.ok ? ((await res.json()) as Record<string, number>) : null;
      }),
    );
    if (perRepo.some((entry) => entry === null)) return null;

    const totals = new Map<string, number>();
    for (const languages of perRepo) {
      for (const [name, bytes] of Object.entries(languages!)) {
        totals.set(name, (totals.get(name) ?? 0) + bytes);
      }
    }

    const totalBytes = [...totals.values()].reduce((a, b) => a + b, 0);
    if (!totalBytes) return null;

    return {
      user: USER,
      profileUrl: site.socials.github,
      repoCount: repos.length,
      totalBytes,
      languages: [...totals.entries()]
        .map(([name, bytes]) => ({ name, bytes, share: bytes / totalBytes }))
        .sort((a, b) => b.bytes - a.bytes),
      recent: repos.slice(0, 4).map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        language: repo.language,
        pushedAt: repo.pushed_at,
      })),
    };
  } catch {
    return null;
  }
}
