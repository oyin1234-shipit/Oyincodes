# Deployment — verbball

Vercel project: `oyincodes/verbball` → **https://verbball.com**
(also **https://www.verbball.com** and **https://verbball.vercel.app**).
`GEMINI_API_KEY` Secret and `GEMINI_MODEL=gemini-3.5-flash-lite` Config are set
for Production and Preview. DNS for `verbball.com` is managed at Namecheap
**Basic DNS** (`dns1.registrar-servers.com`, `dns2.registrar-servers.com`),
pointing to Vercel via external records:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `958e1343af13a2da.vercel-dns-017.com` |

SSL certificates are issued for both apex and `www`. `www.verbball.com`
permanently redirects (308, preserving path and query) to `https://verbball.com`,
the primary domain. The GitHub ↔ Vercel auto-deploy connection is not
configured yet; deploys are pushed manually with `vercel --prod --yes` after
linking the renamed project.

## Prerequisites

- Node.js **20/22 LTS recommended** (local development verified on 18.18.1)
- npm 9+
- A Node-capable host (the `/api/translate` and `/api/status` routes cannot run
  on a static-only host)

## Configuration

Create `.env.local` locally (gitignored) and set the same server environment
variables on your host:

```bash
GEMINI_API_KEY=your-server-side-gemini-key
GEMINI_MODEL=gemini-3.5-flash-lite   # optional
```

Use `.env.example` as the credential-free template. Never prefix the key with
`NEXT_PUBLIC_` or embed it in client code. Rotate the key from your provider
console and update the host environment variable — no app rebuild is required
for a key change.

## Build and serve

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

`npm run start` listens on port `3000` by default. Enable HTTPS so browser local
storage and clipboard access behave reliably in production.

## Verification checklist

1. `npm run build` reports 16 static UI pages and the two `ƒ` Node API routes.
2. `/icon.svg` and `/favicon.ico` serve the original "The Thread" brand mark.
3. Browser checks across all 16 routes: `/`, `/translator`, `/slang`,
   `/proverbs`, `/voice`, `/image`, `/pricing`, `/checkout`, `/login`,
   `/register`, `/dashboard`, `/history`, `/saved`, `/pronunciation`,
   `/conversation`, `/admin` — no unexpected console errors or horizontal
   overflow at mobile, tablet and desktop widths.
4. Translator workspace: selecting languages, rotating the swap control, typing
   text, translating, copying source/translation, clearing, and saving/unsaving/
   deleting private notes all work and persist in this browser's local storage.
5. `/api/status` reports availability without exposing the key; `/api/translate`
   returns real translations, live meaning breakdowns and truthful errors (no
   fabricated output). The homepage's "Same words, different meaning" section
   loads live interpretations for both situations of the selected expression.
   `mailto:hello@verbball.com` appears in the FAQ and footer.
6. Features requiring further external services remain clearly labelled and
   never produce simulated interpretations, transcripts, audio, metrics, prices
   or payments.

## Integrating additional services later

Keep new credentials on the server or on the external service, never in client
bundles or `NEXT_PUBLIC_` variables. Enable UI controls only after real
responses are verified and language pairs have been reviewed with competent
speakers.
