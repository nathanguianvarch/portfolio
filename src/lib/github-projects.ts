import { curated, type Project } from "@/data/projects";
import { API, headers, REVALIDATE, USER } from "@/lib/github";

type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  created_at: string;
  pushed_at: string;
  languages_url: string;
};

/** Markup and build noise: real, but not what a project is "made with". */
const IGNORED_LANGUAGES = new Set([
  "CSS",
  "HTML",
  "Dockerfile",
  "Shell",
  "Makefile",
]);

async function languagesOf(repo: ApiRepo): Promise<string[]> {
  try {
    const res = await fetch(repo.languages_url, {
      headers: headers(),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return [];
    const bytes = (await res.json()) as Record<string, number>;
    const total = Object.values(bytes).reduce((a, b) => a + b, 0);
    return Object.entries(bytes)
      .filter(([name, n]) => !IGNORED_LANGUAGES.has(name) && n / total >= 0.05)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  } catch {
    return [];
  }
}

function merge(list: string[]): string[] {
  const seen = new Set<string>();
  return list.filter((item) => {
    const key = item.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function fromFallback(): Project[] {
  return Object.entries(curated).map(([id, c]) => ({ id, ...c }));
}

/**
 * The project list, read from the public GitHub account: which repos exist,
 * their description, languages, homepage, creation year and archived flag.
 * `data/projects.ts` only adds what an API can't know (screenshots, the story).
 *
 * Any API failure falls back to the curated list instead of an empty section.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(
      `${API}/users/${USER}/repos?per_page=100&sort=pushed`,
      { headers: headers(), next: { revalidate: REVALIDATE } },
    );
    if (!response.ok) return fromFallback();

    const repos = ((await response.json()) as ApiRepo[]).filter(
      // The account's profile repo is not a project.
      (r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase(),
    );
    if (!repos.length) return fromFallback();

    return await Promise.all(
      repos.map(async (repo): Promise<Project> => {
        const extra = curated[repo.name];
        const languages = await languagesOf(repo);
        const tagline = repo.description ?? extra?.tagline ?? repo.name;

        const links: Project["links"] = [];
        if (repo.homepage)
          links.push({ label: "Live site", href: repo.homepage });
        links.push({ label: "Source", href: repo.html_url });

        return {
          id: repo.name,
          name: extra?.name ?? repo.name,
          tagline,
          description: extra?.description ?? [tagline],
          year: String(new Date(repo.created_at).getFullYear()),
          context: extra?.context ?? "Personal project",
          status: repo.archived ? "Archived" : extra?.status,
          stack: merge([...languages, ...(extra?.stack ?? [])]),
          image: extra?.image,
          links,
        };
      }),
    );
  } catch {
    return fromFallback();
  }
}
