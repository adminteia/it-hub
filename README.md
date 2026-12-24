# nxthop

nxthop (`nxthop.io`) helps people find a practical way into IT.

This Next.js app is a mobile-first Dark Tiles experience: a free 2-minute quiz, nine free career roadmaps, bite-size lessons, and a profile that works without a paid login. Existing tools such as the portfolio builder and hosted `/p/[slug]` pages stay available.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Main routes

- `/` — Home with the quiz tile, core IT paths, and hidden-gem paths
- `/quiz` — 2-minute quiz that recommends a path across all nine options
- `/roadmap` — My Roadmap tab: matched path, or pick any free roadmap
- `/roadmap/[slug]` — Timeline, pay range, checkable milestones, certs, and lessons
- `/learn` — Lessons, cert study guides, practice questions, and labeled resources (`?path=<slug>` works)
- `/lessons/[slug]` — Lesson detail pages
- `/profile` — Quiz match, progress, theme, Portfolio Builder, and optional email login
- `/login` — Email sign-in that works without third-party auth keys
- `/portfolio-builder` and `/p/[slug]` — Existing portfolio tools

Quiz results and roadmap checkboxes save in `localStorage`. Theme preference also persists there, with a bootstrap script to avoid a light/dark flash.

## Quiz results API

`POST /api/quiz-results` stores an optional copy of a quiz result when Supabase is configured and `supabase/migrations/0004_create_quiz_results.sql` has been applied. If the table or env vars are missing, the route returns success with `stored: false` so the browser flow still works.

## Portfolio Builder

- `/portfolio-builder` grades a career-changer portfolio, previews the site, downloads HTML, and can publish to `/p/[slug]`.
- Publishing needs `supabase/migrations/0003_create_portfolios.sql` plus the service-role env vars.

## Waitlist and feedback

- `POST /api/waitlist` accepts `{ "email": "<trimmed email>" }`
- `POST /api/feedback` accepts lesson or certification helpfulness feedback

## Scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript
- `npm run build` — production build
