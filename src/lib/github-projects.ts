import { curated, privateProjects, type Project } from "@/data/projects";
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
  default_branch: string;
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

/**
 * The README as HTML. GitHub renders and sanitises it (tables, task lists,
 * code, emoji), so no markdown parser ships to the client. Relative paths
 * would 404 on this site, so they are pointed back at the repository, and the
 * permalink icons are dropped.
 */
async function readmeOf(repo: ApiRepo): Promise<string | undefined> {
  try {
    const res = await fetch(`${API}/repos/${USER}/${repo.name}/readme`, {
      headers: { ...headers(), Accept: "application/vnd.github.html+json" },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return undefined;

    const raw = `https://raw.githubusercontent.com/${USER}/${repo.name}/${repo.default_branch}/`;
    const blob = `https://github.com/${USER}/${repo.name}/blob/${repo.default_branch}/`;
    const absolute = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;
    const resolve = (base: string, url: string) =>
      absolute.test(url) ? url : base + url.replace(/^\.?\//, "");

    return (await res.text())
      .replace(/<a id="user-content-[^"]*" class="anchor"[\s\S]*?<\/a>/g, "")
      .replace(/(\ssrc=")([^"]*)"/g, (_, a, url) => `${a}${resolve(raw, url)}"`)
      .replace(/(<a\s[^>]*?\shref=")([^"]*)"/g, (_, a, url) =>
        url.startsWith("#") ? `${a}${url}"` : `${a}${resolve(blob, url)}"`,
      )
      .replace(
        /<a\s(?![^>]*\btarget=)/g,
        '<a target="_blank" rel="noopener noreferrer" ',
      );
  } catch {
    return undefined;
  }
}

/** File name looked up at the root of each repository. */
const PREVIEW_FILE = "preview.png";

/**
 * The repo's own screenshot: `preview.png` at its root, when it exists.
 * A HEAD request on the raw URL avoids spending API rate limit.
 */
async function previewOf(repo: ApiRepo): Promise<string | undefined> {
  const url = `https://raw.githubusercontent.com/${USER}/${repo.name}/${repo.default_branch}/${PREVIEW_FILE}`;
  try {
    const res = await fetch(url, {
      method: "HEAD",
      next: { revalidate: REVALIDATE },
    });
    return res.ok ? url : undefined;
  } catch {
    return undefined;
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

/**
 * Repo names pinned on the profile. Only GraphQL exposes pins, and GraphQL
 * requires a token (GITHUB_TOKEN). Without one, or on any failure, this
 * returns nothing and the order is just by date.
 */
async function pinnedRepos(): Promise<Set<string>> {
  if (!process.env.GITHUB_TOKEN) return new Set();
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login: String!) {
          user(login: $login) {
            pinnedItems(first: 6, types: REPOSITORY) {
              nodes { ... on Repository { name } }
            }
          }
        }`,
        variables: { login: USER },
      }),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return new Set();
    const json = (await res.json()) as {
      data?: { user?: { pinnedItems?: { nodes: { name?: string }[] } } };
    };
    const nodes = json.data?.user?.pinnedItems?.nodes ?? [];
    return new Set(
      nodes.flatMap((n) => (n.name ? [n.name.toLowerCase()] : [])),
    );
  } catch {
    return new Set();
  }
}

function fromFallback(): Project[] {
  return [
    ...Object.entries(curated).map(([id, c]) => ({
      id,
      ...c,
    })),
    ...privateProjects,
  ].sort((a, b) => b.year.localeCompare(a.year));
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

    const pinned = await pinnedRepos();
    const created = new Map(repos.map((r) => [r.name, r.created_at]));

    const projects = await Promise.all(
      repos.map(async (repo): Promise<Project> => {
        const extra = curated[repo.name];
        const [languages, readme, preview] = await Promise.all([
          languagesOf(repo),
          readmeOf(repo),
          previewOf(repo),
        ]);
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
          selfHosted: extra?.selfHosted,
          stack: merge([...languages, ...(extra?.stack ?? [])]),
          readme,
          image: preview ?? extra?.image,
          links,
          pinned: pinned.has(repo.name.toLowerCase()),
        };
      }),
    );

    // Pinned first, then newest to oldest. Private repos aren't in the API,
    // so they slot in by year (the sort is stable).
    const sorted = projects.sort(
      (a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        created.get(b.id)!.localeCompare(created.get(a.id)!),
    );
    return [...sorted, ...privateProjects].sort(
      (a, b) =>
        Number(b.pinned ?? false) - Number(a.pinned ?? false) ||
        b.year.localeCompare(a.year),
    );
  } catch {
    return fromFallback();
  }
}
