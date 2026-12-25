# Development Progress — verbball

## Current state

**Editorial Atlas redesign + live server-side translation complete.** The app
has an original visual identity, a static frontend for all 16 UI routes, local
drafts/notes, and one server-side Gemini route for real text translation and
auto-detect. The API key stays in gitignored `.env.local` and never reaches the
browser.

## Completed

- 16 UI routes with the Editorial Atlas system: warm ivory, deep navy, cobalt
  interactive controls, coral signal accents, Instrument Serif display accents,
  IBM Plex Mono labels, asymmetric layouts, hairline rules, reduced-motion-safe
  reveals.
- Original logo **"The Thread / Exchange Knot"** in
  `src/components/layout/brand-mark.tsx`, `src/app/icon.svg` and generated
  `src/app/favicon.ico`; three concepts were explored before selecting The
  Thread for legibility at favicon and app-icon scale.
- Homepage refined against the frontend critique brief: clear hero and CTA
  hierarchy, prominent live translator workspace, "Same words, different
  meaning" live comparison, three understanding pillars, typographic language
  index, three-step How it works, FAQ and closing CTA. The planned-features
  roadmap is not shown on the homepage; planned routes stay reachable from the
  footer and clearly labelled unavailable. Pricing/account UI and dead controls
  removed from the homepage;
  all 16 routes remain reachable from the footer. Contact support:
  `hello@verbball.com` (FAQ and footer).
- **Live translation:** `POST /api/translate` validates input and calls Gemini
  (`gemini-3.5-flash-lite` by default) using `GEMINI_API_KEY` from `.env.local`.
  Returns translation, detected source, optional context notes, an optional
  structured `breakdown` (literal, natural, tone, cultural context, alternative)
  and confidence. An optional `situation` field (≤ 200 chars) lets the signature
  comparison section show how context changes one expression's meaning without
  any hardcoded translations. `GET /api/status` exposes only configuration state.
- Translator workspace: interactive language selectors with native script names,
  180° animated swap dial, local draft persistence, character counter,
  copy-source and copy-translation states, clear reset, private local note
  saving, loading/result/error states, and disabled controls when the server key
  is absent.
- Browser-only persistence: `src/lib/browser-storage.ts` and `useLocalNotes()`
  power `/dashboard`, `/history` and `/saved` with local notes; no account or
  remote storage.
- Documentation updated: `README.md`, `docs/ARCHITECTURE.md`,
  `docs/DEPLOYMENT.md` and this file.
- Tests: 28 passing checks covering request validation, API routes,
  localStorage, design tokens, original brand mark, secret boundaries,
  navigation and honest unavailable states.

## Verification

- `npm run lint` — static hygiene checks pass.
- `npm run typecheck` — clean.
- `npm test` — 28/28 pass.
- `npm run build` — 16 static UI pages + 2 Node API routes.
- Browser checks on all 16 routes at `http://localhost:3000` — 200 responses,
  no console errors, no horizontal overflow; live translation verified end to
  end.

## External dependencies still required

- Slang/proverb interpretation and pronunciation guidance/audio
- Voice STT/TTS, image OCR and conversation translation
- Authentication, synced history/saved collections, usage limits, billing and
  admin analytics

None of these are simulated; each affected page states the external dependency
clearly.
