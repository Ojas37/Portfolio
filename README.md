# Ojas Neve — Portfolio

Personal single-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, `lucide-react`, and `next-themes`.

## Tech Stack

- **Framework:** Next.js (App Router) + strict TypeScript
- **Styling:** Tailwind CSS v4 with CSS variable design tokens (warm cream light default, warm dark toggle)
- **Motion:** Framer Motion wrapped in `<MotionConfig reducedMotion="user">`
- **Typography:** Instrument Serif (display), Inter (body), JetBrains Mono (labels/eyebrows) via `next/font/google`
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks & Build

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Deploy to Vercel

1. Push to `https://github.com/Ojas37/Portfolio`.
2. Import the repository in Vercel (zero-config Next.js detection).
3. Optional environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — your production URL (for `sitemap.xml`, `robots.txt`, canonical URL, and OG metadata).
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — your Formspree form endpoint URL (e.g. `https://formspree.io/f/yourId`).

## Placeholders Checklist (What to Fill In)

- [x] **Portrait photo:** Added at `public/ojas.jpg` with `features.hasPortrait: true` in `data/site.ts`.
- [x] **Résumé link:** Points to Google Drive (`links.resume` in `data/site.ts`).
- [x] **Project links:** All 11 public GitHub links and the Custom Apparels live URL are populated in `data/projects.ts`.
- [ ] **Contact form endpoint:** Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` / Vercel env (or `formspreeEndpoint` in `data/site.ts`).
- [ ] **Canonical URL:** Set `NEXT_PUBLIC_SITE_URL` once deployed to your final domain.
- [ ] **Hero status card (optional):** Adjust `hero.statusCard` in `data/site.ts` whenever your role/status changes.
- [ ] **AI assistant (optional):** `features.enableAI` is `false` in `data/site.ts` so the button stays hidden until an LLM API route handler is implemented.

## Structure

- `app/` — layout, theme globals, metadata, favicon SVG, dynamic OG image, sitemap, robots
- `components/` — modular UI sections, modal, command palette, nav, theme controls
- `components/ui/` — reusable primitives (`Section`, `SectionHeading`, `Tag`, `StatPill`)
- `data/` — typed content files (`site.ts`, `projects.ts`, `timeline.ts`, `skills.ts`, `achievements.ts`)
- `public/` — static assets (`ojas.jpg`, `Ojas_Neve_Resume.pdf`)
