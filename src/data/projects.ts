import type { StaticImageData } from "next/image";

// Statically imported screenshots get an automatic blur placeholder.
import questifyShot from "../../public/images/projects/questify.png";

export type Project = {
  /** The GitHub repository name. */
  id: string;
  name: string;
  tagline: string;
  /** Shown in the expanded overlay. Supports *emphasis* markers. */
  description: string[];
  year: string;
  context: string;
  status?: string;
  stack: string[];
  /** Real screenshot. Without one, a typographic panel is rendered. */
  image?: string | StaticImageData;
  links: { label: string; href: string }[];
};

/**
 * What the GitHub API can't know: a display name, a screenshot, the story
 * behind the repo. Keyed by repository name. The repos themselves (which
 * exist, descriptions, languages, homepage, dates, archived flag) come live
 * from the API - see `lib/github-projects.ts`. This also serves as the
 * fallback list if the API can't be reached. Everything here must be
 * checkable in the repo itself (README, package.json, languages).
 */
export type Curated = Omit<Project, "id">;

export const curated: Record<string, Curated> = {
  questify: {
    name: "Questify",
    tagline:
      "A multiplayer music quiz whose questions come from the players' own Spotify statistics.",
    description: [
      "A mobile quiz app: every player signs in with Spotify and the questions are generated from *their real listening statistics*, each one backed by a 30-second audio preview.",
      "Games run in real-time rooms: a 4-digit code to join, up to 5 players, a live count of running games, and the host role handed over automatically when the host leaves. The Spotify authorization code is exchanged *server-side*, so the client secret is never shipped in the app, and tokens are kept in encrypted storage.",
      "*The project is archived, and not for technical reasons.* Spotify's developer policy forbids quiz apps and public API access is now restricted to large companies. The app works, it just can't be published. The code stays online as a reference.",
    ],
    year: "2026",
    context: "Personal project",
    status: "Archived",
    stack: ["TypeScript", "React Native", "Expo", "Node.js", "Spotify API"],
    image: questifyShot,
    links: [
      { label: "Source", href: "https://github.com/nathanguianvarch/questify" },
    ],
  },
  cesizen: {
    name: "CESIZen",
    tagline:
      "A full-stack web application with Supabase, role-based access and an admin back-office.",
    description: [
      "A professional IT project built for my Bachelor's degree. Next.js on the front, *Supabase (PostgreSQL)* for auth and data, with roles and profiles modelled in the database through foreign keys and cascade rules.",
      "The interface is built on *Radix UI primitives* with Tailwind CSS, and data tables use TanStack Table. Tests run with Jest and the project ships with a Dockerfile.",
    ],
    year: "2025",
    context: "Bachelor, CESI",
    stack: [
      "TypeScript",
      "Next.js",
      "Supabase",
      "Radix UI",
      "Tailwind CSS",
      "Jest",
    ],
    image: "/images/projects/cesizen.png",
    links: [
      { label: "Live site", href: "https://cesizen.nathanguianvarch.fr" },
      { label: "Source", href: "https://github.com/nathanguianvarch/cesizen" },
    ],
  },
  "bricoloc-poc": {
    name: "BricoLoc 2.0",
    tagline:
      "A proof of concept of the microservices architecture proposed for BricoLoc 2.0.",
    description: [
      "Built for the individual project of my Master's at CESI: instead of only drawing the architecture, I implemented it as a *working proof of concept*.",
      "It is made of four pieces: a React front-end, an *API gateway* as the single entry point, a catalogue service (tools and categories) and a stock service (availability per warehouse). The whole stack starts with `docker-compose up --build`.",
    ],
    year: "2026",
    context: "Master MAALSI, CESI",
    stack: ["TypeScript", "Bun", "React", "Vite", "Docker"],
    links: [
      {
        label: "Source",
        href: "https://github.com/nathanguianvarch/bricoloc-poc",
      },
    ],
  },
  CosmosLauncherApp: {
    name: "Cosmos Launcher",
    tagline:
      "A C# desktop launcher that starts a game client and its local backend.",
    description: [
      "A Windows desktop launcher written in C#. It starts the game executable with launch options, runs a *local Node.js backend* for the lobby, lets the player pick a nickname and select the installation folder.",
    ],
    year: "2026",
    context: "Personal project",
    stack: ["C#", ".NET", "Node.js"],
    image: "/images/projects/cosmos.png",
    links: [
      {
        label: "Source",
        href: "https://github.com/nathanguianvarch/CosmosLauncherApp",
      },
    ],
  },
  AppXpertsPHP: {
    name: "AppXperts Web",
    tagline:
      "The web client of a business application, built for the Mesguen company.",
    description: [
      "A professional project from my BTS SIO, developed as a team of three: the *lightweight (web) client* for the Mesguen company, written in PHP.",
    ],
    year: "2024",
    context: "BTS SIO",
    stack: ["PHP"],
    links: [
      {
        label: "Source",
        href: "https://github.com/nathanguianvarch/AppXpertsPHP",
      },
    ],
  },
  AppXpertsVB: {
    name: "AppXperts Desktop",
    tagline:
      "The desktop client of the same project, written in Visual Basic .NET.",
    description: [
      "The *heavy (desktop) client* counterpart of AppXperts for the Mesguen company, written in Visual Basic .NET during my BTS SIO, as a team of two.",
    ],
    year: "2024",
    context: "BTS SIO",
    stack: [".NET"],
    links: [
      {
        label: "Source",
        href: "https://github.com/nathanguianvarch/AppXpertsVB",
      },
    ],
  },
};
