# verbball

**Editorial Atlas** — a context-aware African language translation platform with
its own visual identity, a static frontend and one minimal server-side route
for live AI translation.

Initial languages: Yoruba, Igbo, Hausa, Nigerian Pidgin and English.

> **Current status:** Live text translation, auto-detect and a structured
> meaning breakdown (literal meaning, natural meaning, tone, cultural context,
> alternative interpretation) run through `/api/translate`, which calls Gemini
> using `GEMINI_API_KEY` from gitignored `.env.local`. The key never enters the
> browser bundle. Drafts and private notes persist in browser local storage.
> The "Same words, different meaning" section compares live interpretations of
> one expression in two situations — no translations are hardcoded.
> Slang/proverb interpretation, pronunciation, speech, OCR, conversation,
> accounts, billing and admin analytics remain explicitly labelled unavailable
> — none are simulated. Contact support: **hello@verbball.com**.
> Production: **https://verbball.com** (primary; `www.verbball.com` 308-redirects
> to it, and `verbball.vercel.app` also serves the app). See
> [`docs/PROGRESS.md`](docs/PROGRESS.md) for full status.

## Requirements

- Node.js **18.18+** (Node 20/22 LTS recommended)
- npm 9+
- A Node-capable host for the `/api/translate` and `/api/status` routes

## Setup

```bash
cd Oyincodes
npm install
cp .env.example .env.local
```

Set `GEMINI_API_KEY` in `.env.local` (gitignored). Optionally override
`GEMINI_MODEL` (defaults to `gemini-3.5-flash-lite`). Never prefix server
secrets with `NEXT_PUBLIC_` or import them into client components.

```bash
npm run dev   # http://localhost:3000
```

## Commands

```bash
npm run dev        # Development server at http://localhost:3000
npm run build      # Production build
npm run start      # Serve the production build
npm run typecheck  # TypeScript check
npm run lint       # Static hygiene checks (no client secrets, navigation)
npm test           # Node test runner (via tsx)
```

## Project structure

```
src/app/          Next.js App Router pages (16 UI routes), icon.svg, favicon.ico,
                  /api/translate and /api/status route handlers
src/server/       Server-only Gemini adapter (never imported by client code)
src/config/       Design switches (design.ts) and centralized site copy (site.ts)
src/components/   Editorial Atlas layout, UI primitives, effects and feature views
src/hooks/        use-local-notes (localStorage sync)
src/lib/          Languages, navigation, plans, schemas, validation, localStorage
docs/             Architecture, progress and deployment tracking
tests/            Automated unit tests (validation, routes, localStorage, design)
scripts/          Hygiene checks, test runner, favicon generator
```

## Visual identity — Editorial Atlas

- **Palette:** warm ivory `#F7F3EA` canvas, deep navy `#101C36` ink and contrast
  bands, cobalt `#2450E8` for interactive elements, coral `#E86A50` as a sparse
  signal accent. No green, gradients, glow or glassmorphism.
- **Typography:** Plus Jakarta Sans (with Noto Sans for Yoruba/Igbo diacritics),
  IBM Plex Mono for restrained technical labels, Instrument Serif italic for
  expressive display accents.
- **Logo — "The Thread / Exchange Knot":** an original, single-stroke cobalt
  knot with two open ends and a coral terminal point, symbolising one unbroken
  line of meaning passed between people. Used in
  `src/components/layout/brand-mark.tsx`, `src/app/icon.svg` and
  `src/app/favicon.ico`; works on ivory and navy, at favicon and app-icon scale.
- **Composition:** asymmetric editorial grids, hairline rules, numbered indexes,
  generous whitespace, restrained radii and purposeful motion with
  `prefers-reduced-motion` support.

Centralize changes in `src/app/globals.css`, `tailwind.config.ts`,
`src/config/design.ts` and `src/config/site.ts`.

## Deployment

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for deployment and key-rotation notes.

## Roadmap

Interpretation, pronunciation, speech, OCR, conversation, accounts, synced
history/saved collections, usage limits, billing and admin analytics require
further external services. No credentials are hardcoded; when adding services,
keep secrets on the server and never expose them through `NEXT_PUBLIC_` variables.
