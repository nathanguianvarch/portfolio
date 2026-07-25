# Portfolio — Nathan Guianvarc'h

Source of my personal portfolio, live at **[nathanguianvarch.fr](https://nathanguianvarch.fr)**.

A single-page site built around hand-written animation and a few data-driven sections (projects, career, stack, live GitHub stats) with a working contact form.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 with the React Compiler
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) for animations
- `next-themes` for light/dark mode
- [Resend](https://resend.com) for the contact form, validated with Zod
- `lucide-react` and `simple-icons` for icons
- [Bun](https://bun.sh) as package manager

## Getting started

```bash
bun install
cp .env.example .env.local   # then fill in the values (see below)
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script        | Description               |
| ------------- | ------------------------- |
| `bun dev`     | Start the dev server      |
| `bun run build` | Production build        |
| `bun start`   | Serve the production build |
| `bun run lint`  | Run ESLint              |

## Environment variables

Defined in `.env.example`. Real values go in `.env.local` (gitignored).

| Variable         | Description                                                                 |
| ---------------- | --------------------------------------------------------------------------- |
| `RESEND_API_KEY` | Resend API key. Without it the form still validates but asks visitors to email directly. |
| `CONTACT_FROM`   | Sender address, on a domain verified in Resend.                             |
| `CONTACT_TO`     | Where messages land. Defaults to the email in `src/data/site.ts`.           |

## Project structure

```
src/
├── app/                # Routes, layout, server action (contact), OG image, sitemap, robots
├── components/
│   ├── sections/       # Hero, projects, career, skills, GitHub, about, contact
│   ├── projects/       # Project overlay and visuals
│   ├── layout/         # Header, footer, shell
│   ├── motion/         # Reusable animation primitives
│   └── ui/             # Base UI components
├── data/               # Content: site, projects, career, skills
└── lib/                # GitHub fetching, motion helpers, hooks, utils
```

## Editing content

Most of the site is driven by files in `src/data/`:

- `site.ts` — name, role, email, socials, hero and about copy, navigation
- `projects.ts` — featured projects
- `career.ts` — experience timeline
- `skills.ts` — tech stack

GitHub stats are fetched server-side and revalidated every 6 hours (`src/lib/github.ts`).

## Deployment

Deployed on [Vercel](https://vercel.com). Set the environment variables above in the project settings.

## Contact

[nathanguianvarch@gmail.com](mailto:nathanguianvarch@gmail.com) · [GitHub](https://github.com/nathanguianvarch) · [LinkedIn](https://www.linkedin.com/in/nathanguianvarch)
