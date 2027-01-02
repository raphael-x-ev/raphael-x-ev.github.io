# Portfolio v2

Personal portfolio site for **Raphael E. Valdez**, a software engineer focused on AI Driven Development and Full Stack Development. Built as a space-age-themed, fully static Next.js site.

## What it does

- **Home** — Hero with resume download, mission profile, a filterable Skills & Tools section (Frontend, Backend, AI & Automation, Tools & Platforms) with brand icons, AI-driven development workflow, and contact channels.
- **Career** — Timeline of work experience (roles, companies, date ranges, and summaries) plus certifications with verifiable credential links.
- **Projects** — Selected projects and experiments with descriptions, tags, and links.
- **Build Log** — Work logs are pulled from the [`raphael-x-ev/work-log`](https://github.com/raphael-x-ev/work-log) GitHub repository at build time into a SQLite database, then queried in the browser with [`sql.js`](https://sql.js.org) (SQLite compiled to WebAssembly). Supports keyword search, tag filtering, and pagination (10 per page), with loading skeletons, error handling, retry, and a live GitHub fallback if the SQLite index is unavailable.
- **Contact** — Email, WhatsApp, and Viber contact options plus a **Message Me** form (delivered to the owner's inbox via Web3Forms), all in modal dialogs. A quick Message Me icon is also available in the header on every page.
- **Responsive + themed** — Space-age design with animated starfield, custom typography, and mobile-friendly navigation.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, static export via `output: "export"`)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/postcss` and `@tailwindcss/turbopack`)
- [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) with Anton, Space Grotesk, and JetBrains Mono
- [`react-icons`](https://react-icons.github.io/react-icons/) for skill and tool brand icons
- SQLite via [`sql.js`](https://sql.js.org) for the Build Log search index
- GitHub raw content as the Build Log data source (and runtime fallback)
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
| `npm run dev` | Refresh the Build Log SQLite index, then start the development server |
| `npm run build` | Refresh the Build Log SQLite index, then build the static site into `out/` |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:work-logs` | Rebuild `public/data/work-logs.sqlite` from the work-log repo |

`predev` and `prebuild` run `scripts/build-work-logs-db.mjs`, which fetches the markdown work logs from GitHub, writes the generated SQLite database to `public/data/work-logs.sqlite`, and copies the `sql.js` WebAssembly binary to `public/sql-wasm.wasm`. Both files are generated and gitignored; if the fetch fails, an existing database is kept.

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
  sections/        # Home page sections (hero, mission profile, skills, AI workflow, contact)
  ui/              # Modals, starfield, horizon, icons, orbit mark, headings
  build-log-*.tsx  # Build log card and skeleton
data/              # Projects, skills, and work experience content
lib/               # Site metadata/nav, work-log SQLite query layer, GitHub fallback fetcher, utilities
scripts/           # Build-time scripts (work-log SQLite database generator)
public/            # Static assets (resume, icons, generated SQLite DB + sql.js wasm)
```

## Deployment

The site is statically exported to `out/` and deployed to GitHub Pages automatically on pushes to `main` via `.github/workflows/deploy.yml`.

```bash
npm run build
```

The workflow reads `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` from repository secrets. Add it under **Settings → Secrets and variables → Actions** so the Message Me form works in production; because it is baked in at build time, re-run the workflow after changing it.
