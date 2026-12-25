/**
 * Site content configuration — edit copy here without touching components.
 * Honesty rule: no fabricated testimonials, partner logos, metrics, prices or
 * hardcoded translations. Interpretations come only from /api/translate.
 */
export const siteConfig = {
  brand: {
    name: "verbball",
    byline: "Verbball by Oyincodes",
    tagline: "African Languages. Understood.",
    description:
      "Explore the meaning behind Yoruba, Igbo, Hausa and Nigerian Pidgin expressions — tone, context and the meaning behind everyday words.",
  },
  nav: {
    cta: "Open Translator",
  },
  hero: {
    eyebrow: "CONTEXT-AWARE AFRICAN LANGUAGE INTELLIGENCE",
    title: "African languages,",
    titleAccent: "understood in context.",
    description:
      "Explore the meaning behind everyday expressions, slang and proverbs. Discover how tone, culture and context can change what words really mean.",
    primaryCta: "Explore Verbball",
    secondaryCta: "See how it works",
  },
  context: {
    eyebrow: "01 / SAME WORDS, DIFFERENT MEANING",
    title: "Meaning moves with the situation.",
    description:
      "Pick an expression and compare two situations. The literal wording stays the same; the interpretation changes with context.",
    disclaimer: "Live machine interpretation · Not speaker-reviewed",
  },
  understand: {
    eyebrow: "02 / WHAT VERBBALL HELPS YOU UNDERSTAND",
    title: "Beyond the dictionary definition.",
    items: [
      {
        title: "Meaning beyond words",
        body: "Idioms and expressions that cannot be translated naturally word for word.",
      },
      {
        title: "Tone and intention",
        body: "Whether an expression sounds playful, affectionate, sarcastic, respectful, formal or direct.",
      },
      {
        title: "Cultural context",
        body: "How setting, relationship and shared references shape what someone means.",
      },
    ],
  },
  coverage: {
    eyebrow: "03 / LANGUAGES",
    note: "Live text translation is available for these five languages. Quality varies by pair and situation; interpretations are machine-generated and not speaker-reviewed.",
  },
  howItWorks: {
    eyebrow: "04 / HOW IT WORKS",
    title: "Three steps from words to meaning.",
    steps: [
      {
        title: "Choose your languages",
        body: "Pick a source language or let the server detect it, then choose what to read in.",
      },
      {
        title: "Enter or explore an expression",
        body: "Type your own text or start from a sample expression in the workspace.",
      },
      {
        title: "Understand its meaning and context",
        body: "Read the translation alongside literal meaning, tone and cultural context.",
      },
    ],
  },
  roadmap: {
    eyebrow: "05 / PLANNED, NOT YET AVAILABLE",
    title: "Where Verbball is heading.",
    description:
      "These ideas are part of the product vision. They are listed as future concepts, not working controls.",
  },
  faqs: {
    eyebrow: "06 / QUESTIONS",
    title: "Clear answers, no inflated claims.",
  },
  cta: {
    eyebrow: "07 / GET STARTED",
    title: "Understand the meaning, not just the words.",
    description:
      "Translate an expression, compare it in context, and keep private notes in this browser.",
  },
  footer: {
    description:
      "African languages, understood with context, culture and meaning. Built for the way people actually speak.",
    statusLine: "Live server translation · Server-side key · Local drafts & notes",
    supportEmail: "hello@verbball.com",
  },
  /** Local-storage contract kept for documentation and automated checks. */
  technical: {
    code: `LOCAL STORAGE / THIS BROWSER ONLY

{
  "verbball.translator_draft.v1": {
    "source": "yo",
    "target": "en",
    "text": "…",
    "includeContext": true
  },
  "verbball.local_notes.v1": [
    { "source_text": "…", "comment": "…", "rating": 5 }
  ]
}

// /api/translate · /api/status · No client keys · No fabricated output`,
  },
} as const;
