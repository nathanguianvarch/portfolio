import type { StaticImageData } from "next/image";

// Statically imported screenshots get an automatic blur placeholder.
import questifyShot from "../../public/images/projects/questify.png";
import stockShot from "../../public/images/projects/stock-cereales.png";
import portfolioLight from "../../public/images/projects/portfolio-light.png";
import portfolioDark from "../../public/images/projects/portfolio-dark.png";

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
  /** Runs on my own infrastructure. */
  selfHosted?: boolean;
  /** Pinned on the GitHub profile: listed before the rest. */
  pinned?: boolean;
  stack: string[];
  /** The repo README, rendered to HTML by GitHub. Replaces `description` in the overlay. */
  readme?: string;
  /** Real screenshot. Without one, a typographic panel is rendered. */
  image?: string | StaticImageData;
  /** `contain` keeps a non-16:9 or transparent image whole instead of cropping it. */
  imageFit?: "cover" | "contain";
  /** Shown instead of `image` in the dark theme. */
  imageDark?: string | StaticImageData;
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
    ],
    year: "2026",
    context: "Personal project",
    selfHosted: true,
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

/**
 * Projects the GitHub API can't list, so they are listed by hand: private
 * repositories (no source link) and public ones hosted elsewhere (GitLab).
 */
export const privateProjects: Project[] = [
  {
    id: "stock-cereales",
    name: "Stock Céréales",
    tagline:
      "A web app to track grain stocks across storage depots, built during my internship at Eureden.",
    description: [
      "Built during my second-year BTS SIO internship (SLAM option) at *Eureden*, an agricultural and food cooperative group. Each collection depot stores several grains (wheat, barley, maize, rapeseed...), organic or conventional, for human food, animal feed or seed.",
      "Depots *declare their quantities* per product with a free comment and an urgency flag, while management gets an overview of every depot, filtered by sector and organic / conventional, and can export it to Excel or PDF. Grains can also be added, enabled, disabled and deleted.",
      "The front-end is a *Vue 3 + TypeScript* app (Vite, Vuetify, Vuex). It talks to a *PHP 8.2* JSON API backed by an *Oracle* database through oci8, using prepared statements. The whole stack runs with Docker Compose. The repository is private, as it belongs to my internship.",
    ],
    year: "2024",
    context: "BTS SIO internship, Eureden",
    stack: [
      "Vue 3",
      "TypeScript",
      "Vite",
      "Vuetify",
      "Vuex",
      "PHP",
      "Oracle",
      "Docker",
    ],
    image: stockShot,
    links: [],
  },
  {
    id: "re-sources-relationnelles",
    name: "(RE)Sources Relationnelles",
    tagline:
      "A platform to share resources that strengthen relationships, with a web client, a mobile app and a REST API.",
    description: [
      "A school project built at CESI, open source on GitLab. Users publish and browse *relational resources* by category, relation type and resource type, comment on them and report inappropriate content, while moderators and administrators validate what gets published.",
      "The *Spring Boot 3 / Java 21* REST API is backed by *MariaDB*, with JWT authentication and refresh tokens, roles, and personal data (first and last names) *encrypted at rest*. The web client is a *Vue 3* app on the French government design system (DSFR), and the mobile app is built with *React Native* and Expo. The whole stack runs with Docker Compose.",
    ],
    year: "2025",
    context: "Bachelor, CESI",
    stack: [
      "Java",
      "Spring Boot",
      "MariaDB",
      "Vue 3",
      "TypeScript",
      "React Native",
      "Expo",
      "Docker",
    ],
    image:
      "https://gitlab.com/projets-scolaires-cesi/re-sources-relationnelles/-/raw/develop/preview.png",
    imageFit: "contain",
    links: [
      {
        label: "Source",
        href: "https://gitlab.com/projets-scolaires-cesi/re-sources-relationnelles",
      },
    ],
  },
  {
    id: "portfolio",
    name: "Portfolio",
    tagline:
      "This site: a personal portfolio whose projects are pulled live from my GitHub profile.",
    description: [
      "The site you are on. Built with *Next.js* and React, styled with Tailwind CSS and animated with Motion, with light and dark themes.",
      "The projects list is *fetched from the GitHub API*: repositories, languages, dates, pinned items and rendered READMEs come live and are revalidated, with a hand-curated list as fallback. The contact form sends emails through Resend, validated with Zod.",
    ],
    year: "2026",
    context: "Personal project",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Motion"],
    image: portfolioLight,
    imageDark: portfolioDark,
    links: [{ label: "Live site", href: "https://nathanguianvarch.fr" }],
  },
];
