# Portfolio v2

Personal portfolio site for **Raphael E. Valdez**, a software engineer focused on AI Driven Development and Full Stack Development. Built as a space-age-themed, fully static Next.js site.

## What it does

- **Home** — Hero with resume download, mission profile, AI-driven development workflow, and contact channels.
- **Career** — Timeline of work experience (roles, companies, date ranges, and summaries).
- **Projects** — Selected projects and experiments with descriptions, tags, and links.
- **Build Log** — Fetches work logs live from the [`raphael-x-ev/work-log`](https://github.com/raphael-x-ev/work-log) GitHub repository, parses their markdown frontmatter, and renders them with pagination (10 per page), loading skeletons, error handling, and retry.
- **Contact** — Email, WhatsApp, and Viber contact options plus a **Message Me** form (delivered to the owner's inbox via Web3Forms), all in modal dialogs. A quick Message Me icon is also available in the header on every page.
- **Responsive + themed** — Space-age design with animated starfield, custom typography, and mobile-friendly navigation.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, static export via `output: "export"`)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/postcss` and `@tailwindcss/turbopack`)
- [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) with Anton, Space Grotesk, and JetBrains Mono
- GitHub REST API for the live Build Log
- [Web3Forms](https://web3forms.com) for the static-site contact form
- ESLint (`eslint-config-next`)
- GitHub Actions + GitHub Pages for deployment

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | For the Message Me form | Web3Forms access key; get one free at [web3forms.com](https://web3forms.com). Without it, the form shows a direct-email fallback. |

## Project Structure

```text
app/               # Pages (home, career, projects, build-log), layout, global styles
components/
  layout/          # Header, footer, navigation tabs
  sections/        # Home page sections (hero, mission profile, AI workflow, contact)
  ui/              # Modals, starfield, horizon, icons, orbit mark, headings
  build-log-*.tsx  # Build log card and skeleton
data/              # Projects and work experience content
lib/               # Site metadata/nav, GitHub work-log fetcher/parser, utilities
public/            # Static assets (resume, icons)
```

## Deployment

The site is statically exported to `out/` and deployed to GitHub Pages automatically on pushes to `main` via `.github/workflows/deploy.yml`.

```bash
npm run build
```

The workflow reads `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` from repository secrets. Add it under **Settings → Secrets and variables → Actions** so the Message Me form works in production; because it is baked in at build time, re-run the workflow after changing it.
