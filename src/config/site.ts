/**
 * Site content configuration — edit copy here without touching components.
 * Honesty rule: no fabricated testimonials, partner logos, metrics or prices.
 * Browser-only build: no backend routes, no API keys, no simulated AI output.
 */
export const siteConfig = {
  brand: {
    name: "verbball",
    tagline: "African Languages. Understood.",
    description:
      "Context-aware African language intelligence. Translate with culture, register and meaning — never invented answers.",
  },
  nav: {
    cta: "Open Translator",
    login: "Log in",
  },
  hero: {
    eyebrow: "01 / CONTEXT-AWARE LANGUAGE INTELLIGENCE",
    title: "African languages,",
    titleAccent: "understood in context.",
    description:
      "A workspace built for Yoruba, Igbo, Hausa, Nigerian Pidgin and English — designed around meaning, register and cultural nuance, with uncertainty stated honestly.",
    primaryCta: "Open Translator",
    secondaryCta: "Explore the platform",
    meta: "Live server translation · Local drafts & notes · Key stays server-side",
  },
  coverage: {
    eyebrow: "INITIAL LANGUAGE MATRIX",
    note: "Quality is reviewed per language pair with competent speakers; no pair is claimed accurate by default.",
  },
  problem: {
    eyebrow: "02 / THE PROBLEM",
    title: "Literal translation loses what people actually mean.",
    description:
      "African expressions carry social register, idiom and shared history. A word-for-word engine can return grammatically tidy text that is wrong in the room.",
    signals: [
      { code: "REGISTER", label: "Who is speaking to whom" },
      { code: "IDIOM", label: "Meaning beyond the words" },
      { code: "UNCERTAINTY", label: "Flagged, never guessed" },
    ],
  },
  features: {
    eyebrow: "03 / PLATFORM CAPABILITIES",
    title: "One platform, built for real speech.",
    description:
      "Every surface is designed with the same editorial clarity. Live text translation runs through a server-side API; interpretation and speech require further services — no placeholder output is shown.",
  },
  technical: {
    eyebrow: "04 / FRONTEND ARCHITECTURE",
    title: "Runs in your browser. Secrets stay on the server.",
    description:
      "Static pages call a minimal server route for live translation; the API key stays in server-side environment variables and never reaches the browser. Drafts and private notes are stored in local storage.",
    code: `LOCAL STORAGE / THIS BROWSER ONLY

{
  "verbball.translator_draft.v1": {
    "source": "yo",
    "target": "en",
    "text": "…",
    "include_context": false
  },
  "verbball.local_notes.v1": [
    { "source_text": "…", "comment": "…", "rating": 5 }
  ]
}

// /api/translate · /api/status · No client keys · No fabricated output`,
    footer: "Static frontend · Server-side key · Local-first drafts",
  },
  plans: {
    eyebrow: "05 / ACCESS",
    title: "Free to start, room to grow.",
    description:
      "Essential translation is intended to stay accessible to everyone. Prices and numeric limits are configured by the service operator — never hardcoded in this interface.",
  },
  faqs: {
    eyebrow: "06 / QUESTIONS",
    title: "Clear answers, no inflated claims.",
  },
  cta: {
    eyebrow: "07 / GET STARTED",
    title: "Understand the meaning, not just the words.",
    description:
      "Translate text, set a language pair and save private notes in the translator workspace.",
  },
  footer: {
    description:
      "African languages, understood with context, culture and meaning. Built for the way people actually speak.",
    statusLine: "Live server translation · Server-side key · Local drafts & notes",
  },
} as const;
