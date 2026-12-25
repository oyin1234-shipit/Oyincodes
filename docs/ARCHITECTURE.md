# Architecture — verbball (Editorial Atlas, server-backed translation)

## Scope and operating model

verbball is a Next.js 15 App Router frontend with **two minimal server route
handlers** for live AI translation. All 16 UI pages are statically prerendered;
the API routes run on the Node runtime.

| Route | Purpose |
| --- | --- |
| `GET /api/status` | Reports `{ translation: { available: boolean } }` from `Boolean(process.env.GEMINI_API_KEY)`. Never exposes the key or model credentials. |
| `POST /api/translate` | Validates `{ source, target, text, includeContext, situation? }`, calls Gemini via `src/server/gemini.ts`, returns `{ source, detected, target, translation, contextNotes, breakdown, confidence }` or a truthful error (400 / 429 / 502 / 503). `breakdown` contains live `literal`, `natural`, `tone`, `culturalContext` and `alternative` fields when context is requested; `situation` (≤ 200 chars) lets the UI compare one expression across two scenarios without hardcoding interpretations. |

Secrets live only in **gitignored `.env.local`** (`GEMINI_API_KEY`, optional
`GEMINI_MODEL`, default `gemini-3.5-flash-lite`). `.env.example` is the
credential-free template. No client component imports `@/server/*`, reads
`process.env.GEMINI_*`, or uses `NEXT_PUBLIC_` secrets.

Client temporary persistence uses `window.localStorage` via
`src/lib/browser-storage.ts`:

| Key | Contents |
| --- | --- |
| `verbball.translator_draft.v1` | Selected source/target languages, draft source text and context checkbox |
| `verbball.local_notes.v1` | Private notes (source text, rating, comment, saved flag, timestamp) |

`useLocalNotes()` keeps `/dashboard`, `/history` and `/saved` in sync via a
custom `verbball:local-notes-changed` event and the browser `storage` event.

## Features requiring further external services

The following are **not available** in this build and are explicitly labelled as
such in the UI. Nothing is mocked or simulated:

- Slang/proverb interpretation, pronunciation guidance and audio playback
- Voice STT/TTS, image OCR and two-person conversation translation
- Authentication, cross-device history/saved collections, usage limits,
  subscription billing/checkout and admin analytics/cost reporting

## Frontend structure

- `src/app/` — 16 static UI pages, `icon.svg`, `favicon.ico` and `api/` handlers.
- `src/server/gemini.ts` — server-only Gemini adapter with structured JSON
  output, timeouts, source-language detection and honest confidence notes.
- `src/lib/translate-validation.ts` — shared request/result types and validation.
- `src/components/layout/` — `Navbar`, `Footer`, `BrandMark` ("The Thread").
- `src/components/features/` — `TranslationPanel` (selectors with invalid-pair
  prevention, rotated swap dial, example expression prompts, live
  Translate/copy/loading/error/result states, local draft & notes),
  `ContextExamples` (live two-scenario comparison), `MeaningBreakdown`
  (ruled editorial display of live literal/natural/tone/context/alternative
  fields), `LanguageSelect`, `PlannedFeature`, `UnavailablePanel`, `EmptyState`
  and all route views.
- `src/components/ui/` — token-driven `Button`, `Card`, `Badge`, `Alert`,
  `Container`, `SectionHeading`.
- `src/components/effects/` — server-rendered `Reveal`, `Stagger` and optional
  atmospheric primitives (disabled by default in `design.ts`).
- `src/config/` — `design.ts` effect switches and `site.ts` centralized copy.
- `src/lib/` — `languages.ts`, `navigation.ts`, `plans.ts`, `schemas.ts`,
  `browser-storage.ts`.
- `scripts/lint-checks.mjs` + `tests/` — static hygiene and unit checks.

## Design system — Editorial Atlas

- `src/app/globals.css` — CSS tokens for ivory/navy/cobalt/coral, restrained
  radii and shadows, hairline `rule-grid`, editorial labels, reveal keyframes and
  `prefers-reduced-motion` support.
- `tailwind.config.ts` — consumes the tokens and defines `navy`, `cobalt`,
  `ivory`, `coral` scales plus `sans`, `body`, `display` and `mono` fonts.
- `src/config/design.ts` — switch for atmospheric effects and reveal motion.
  Atmospheric glows and gradients are off by default.
- `src/config/site.ts` — centralized copy for hero, context comparison,
  understanding pillars, languages, how it works, FAQ, support email and CTA.
  Planned features are intentionally kept off the homepage so visitors see only
  live, usable experiences.

Navigation: `PRIMARY_NAV` is intentionally slim (Translator, Slang, Proverbs,
How it works, FAQ); all 16 UI pages remain reachable via `FOOTER_GROUPS`.

Honesty rule: fabricated testimonials, partner logos, metrics, prices and
hardcoded translations are intentionally omitted. Every interpretation shown
on the homepage is fetched live and labelled as unreviewed machine output.

## Language quality principles

Translation quality is not assumed equal across Yoruba, Igbo, Hausa, Nigerian
Pidgin and English. The Gemini prompt preserves register, idioms and diacritics,
flags low confidence and avoids invented cultural claims; per-pair quality must
still be reviewed with competent speakers.
