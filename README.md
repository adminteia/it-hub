# nxthop

nxthop (`nxthop.io`) helps people move from any industry into tech.

This Next.js app includes a career-changer landing page with an email waitlist, beginner skill lessons, an entry-level certifications hub, interview prompts, a job board directory, a resume grader, and a portfolio builder.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Lessons and certifications

- `/lessons` lists starter lessons with track filters and browser-saved completion progress.
- `/lessons/[slug]` is a lesson detail page with takeaways, a mini-checklist, and a complete toggle.
- `/certifications` compares six entry-level certifications and links to official or well-known free study resources.
- Lesson and certification pages include a "Was this helpful?" form that posts to `POST /api/feedback`.

## Portfolio Builder

- `/portfolio-builder` grades a career-changer portfolio with a rule-based first-job checklist, previews the site, downloads a standalone HTML file, and can publish to `/p/[slug]`.
- The grader does not require an LLM API key. An optional model layer can wrap `gradePortfolio` later.
- Publishing needs `supabase/migrations/0003_create_portfolios.sql` applied to the Supabase project, plus the same service-role env vars as the waitlist.

`POST /api/portfolios` accepts:

```json
{ "slug": "optional-custom-slug", "data": { "fullName": "Jordan Hale", "theme": "nxthop" } }
```

Expected success response:

```json
{ "slug": "jordan-hale", "url": "/p/jordan-hale", "score": 82, "grade": "B" }
```

`GET /api/portfolios/[slug]` returns the published portfolio, or `404` if it is missing.

## Lab Videos

Lab Videos is hidden from navigation and the landing page until `src/data/labVideos.ts` contains at least one video. The `/lab-videos` route and page component stay in the codebase. Add videos to that file to show Lab Videos in the UI again.

## Waitlist

The landing page form posts JSON to `POST /api/waitlist`:

```json
{ "email": "<trimmed email>" }
```

with `Content-Type: application/json`. The API route is implemented separately.

Expected responses:

- `201`: `{ "ok": true, "alreadyJoined": false, "message": string }` for a new signup
- `200`: `{ "ok": true, "alreadyJoined": true, "message": string }` when the email is already on the waitlist
- `400` and other error statuses: `{ "ok": false, "error": string }`

## Feedback

Lesson pages send `contentType: "lesson"` and the lesson slug. Certification cards send `contentType: "certification"` and the certification id, such as `comptia-a-plus`.

```json
{ "contentType": "lesson" | "certification", "slug": string, "helpful": boolean, "note"?: string }
```

Expected responses:

- `201`: `{ "ok": true, "message": "Thanks for the feedback!" }`
- `400`, `503`, and `500`: `{ "ok": false, "error": string }`

## Scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript
- `npm run build` — production build
