import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Compass,
  Globe2,
  HeartHandshake,
  Languages,
  MessageCircle,
  Mic,
  ShieldCheck,
  Sparkles,
  Terminal,
  Volume2,
} from "lucide-react";
import { Reveal, Stagger } from "@/components/effects/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TranslationPanel } from "@/components/features/translation-panel";
import { siteConfig } from "@/config/site";
import { LANGUAGES } from "@/lib/languages";
import { PLAN_COMPARISON } from "@/lib/plans";

const FEATURES = [
  {
    title: "AI Text Translator",
    description:
      "Translate between supported languages while preserving everyday meaning, punctuation and tone.",
    icon: Languages,
    status: "Live · Server API",
    href: "/translator",
  },
  {
    title: "AI Slang Interpreter",
    description:
      "Understand Nigerian Pidgin, informal expressions and what speakers actually mean.",
    icon: MessageCircle,
    status: "External API required",
    href: "/slang",
  },
  {
    title: "Proverb Interpreter",
    description:
      "Separate literal wording from cultural meaning, with context and usage examples.",
    icon: BookOpen,
    status: "External API required",
    href: "/proverbs",
  },
  {
    title: "Voice Translation",
    description:
      "Speak and see translations, enabled only for languages with verified speech support.",
    icon: Mic,
    status: "External speech API required",
    href: "/voice",
  },
  {
    title: "Image Translation",
    description:
      "Upload signs, menus or notices, review extracted text, then translate it.",
    icon: Camera,
    status: "External OCR required",
    href: "/image",
  },
  {
    title: "Pronunciation Guide",
    description:
      "Learn how translated expressions sound, with clearly labelled approximate guidance.",
    icon: Volume2,
    status: "External speech API required",
    href: "/pronunciation",
  },
  {
    title: "Conversation Mode",
    description:
      "A two-person space showing original and translated messages side by side.",
    icon: HeartHandshake,
    status: "External API required",
    href: "/conversation",
  },
] as const;

const FAQS = [
  {
    question: "Which languages does verbball support?",
    answer:
      "The initial release focuses on Yoruba, Igbo, Hausa, Nigerian Pidgin and English, with wider African expansion planned. Translation quality varies by language pair and is evaluated with competent speakers before we claim high accuracy.",
  },
  {
    question: "How is verbball different from word-for-word translation?",
    answer:
      "African languages carry context, idioms, proverbs and social meaning that literal translation often loses. verbball is designed to explain intended meaning, register and cultural context, and to acknowledge uncertainty rather than invent answers.",
  },
  {
    question: "Do I need an account to translate?",
    answer:
      "No. Essential translation is intended to be available without registration. An account will be needed for saved history, subscriptions and synced preferences once those features are released.",
  },
  {
    question: "Is live AI translation available in this build?",
    answer:
      "Yes, for text translation between Yoruba, Igbo, Hausa, Nigerian Pidgin and English. Requests go through a server-side route so the API key never reaches the browser; your draft and private notes stay in local storage. Speech, interpretation and accounts remain unavailable until their services are connected.",
  },
  {
    question: "Will my text or audio be used to train AI models?",
    answer:
      "Sensitive user content must not be used to train AI models without appropriate consent. History will be optional and deletable, with clear privacy information provided before any external processing begins.",
  },
] as const;

export default function LandingPage() {
  return (
    <>
      {/* Hero — asymmetric editorial composition with the real translator workspace */}
      <section className="relative overflow-hidden border-b border-navy-100 bg-ivory-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rule-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-px bg-navy-100 lg:block"
        />
        <Container className="relative pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <Reveal>
                <p className="tech-label flex items-center gap-2 text-coral-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
                  {siteConfig.hero.eyebrow}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 text-[2.75rem] font-bold leading-[0.98] tracking-[-0.05em] text-navy-900 sm:text-6xl lg:text-7xl xl:text-[5.75rem]">
                  {siteConfig.hero.title}
                  <br />
                  <span className="font-display font-normal italic tracking-[-0.02em] text-cobalt-600">
                    {siteConfig.hero.titleAccent}
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {siteConfig.hero.description}
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/translator"
                    className={buttonStyles("primary", "lg")}
                  >
                    {siteConfig.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#platform"
                    className={buttonStyles("outline", "lg")}
                  >
                    {siteConfig.hero.secondaryCta}
                  </Link>
                </div>
                <p className="tech-label mt-6 text-muted/75">
                  {siteConfig.hero.meta}
                </p>
              </Reveal>
            </div>

            <Reveal delay={200} className="hidden lg:block">
              <div className="border-l border-navy-200 pl-7">
                <p className="tech-label text-coral-600">THE EXCHANGE</p>
                <p className="mt-3 max-w-[13rem] font-display text-2xl italic leading-snug text-navy-900">
                  Meaning moves between people, not just between words.
                </p>
                <span className="mt-4 block h-[2px] w-12 bg-cobalt-500" />
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} className="mt-14 sm:mt-16">
            <div className="flex items-center justify-between border-b border-navy-900 pb-3">
              <span className="tech-label text-navy-900">
                TRANSLATOR WORKSPACE
              </span>
              <span className="tech-label hidden text-muted/75 sm:inline">
                LOCAL DRAFT · NO ACCOUNT REQUIRED
              </span>
            </div>
            <div className="mt-6">
              <TranslationPanel compact />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Language matrix — typographic index, not a logo wall */}
      <section
        id="languages"
        className="scroll-mt-20 border-b border-navy-100 bg-canvas"
      >
        <Container className="py-10 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="tech-label text-cobalt-600">
                {siteConfig.coverage.eyebrow}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                {siteConfig.coverage.note}
              </p>
            </div>
            <ul className="grid grid-cols-1 border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-1">
              {LANGUAGES.map((language, index) => (
                <li
                  key={language.code}
                  className="flex items-baseline justify-between gap-4 border-b border-navy-100 py-3"
                >
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span className="tech-label text-coral-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
                      {language.nativeName}
                    </span>
                  </div>
                  <span className="tech-label text-muted/70">
                    {language.code.toUpperCase()} · {language.name.toUpperCase()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Problem / value proposition — deep navy editorial band */}
      <section id="problem" className="scroll-mt-20 bg-navy-900 text-ivory-100">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="tech-label text-coral-300">
                {siteConfig.problem.eyebrow}
              </p>
              <Reveal>
                <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
                  Literal translation loses what people{" "}
                  <span className="font-display font-normal italic text-coral-300">
                    actually mean.
                  </span>
                </h2>
              </Reveal>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/75 sm:text-lg">
                {siteConfig.problem.description}
              </p>
              <Link
                href="/translator"
                className="link-underline mt-8 text-sm font-semibold text-ivory-100 hover:text-coral-200"
              >
                Open the translator workspace
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:pt-12">
              <div className="border-t border-navy-700 pt-5">
                <div className="flex items-center justify-between">
                  <span className="tech-label text-coral-300">CONTEXT MODEL</span>
                  <span className="tech-label text-ivory-200/45">
                    SIGNAL CHECK
                  </span>
                </div>
                <Stagger className="mt-5 divide-y divide-navy-700">
                  {siteConfig.problem.signals.map((signal, index) => (
                    <div
                      key={signal.code}
                      className="flex items-center justify-between gap-4 py-5"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="tech-label text-coral-300">
                          0{index + 1}
                        </span>
                        <div>
                          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-ivory-100">
                            {signal.code}
                          </p>
                          <p className="mt-1 text-sm text-ivory-200/70">
                            {signal.label}
                          </p>
                        </div>
                      </div>
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-cobalt-300"
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </Stagger>
                <p className="mt-4 font-mono text-[11px] leading-relaxed text-ivory-200/45">
                  Quality marked unevaluated until competent-speaker review.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Platform capabilities — numbered editorial index instead of repeated cards */}
      <section
        id="platform"
        className="scroll-mt-20 border-b border-navy-100 bg-canvas py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <SectionHeading
              eyebrow={siteConfig.features.eyebrow}
              title={siteConfig.features.title}
            />
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {siteConfig.features.description}
            </p>
          </div>

          <div className="mt-12 border-t border-navy-900">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group grid gap-4 border-b border-navy-100 py-6 transition-colors duration-200 hover:bg-ivory-50 sm:grid-cols-[3rem_2.5rem_1fr_auto] sm:items-center sm:gap-6 sm:px-4"
                >
                  <span className="tech-label text-coral-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-navy-100 bg-ivory-50 text-cobalt-600 transition-colors duration-200 group-hover:border-cobalt-300 group-hover:bg-cobalt-50">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold tracking-tight text-navy-900 transition-colors group-hover:text-cobalt-700 sm:text-xl">
                      {feature.title}
                    </h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <Badge tone="neutral">{feature.status}</Badge>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-navy-700 transition-transform duration-200 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-600"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Architecture — truthful local-first contract in the same technical style */}
      <section
        id="architecture"
        className="scroll-mt-20 bg-ivory-50 py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="tech-label text-cobalt-600">
                {siteConfig.technical.eyebrow}
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-navy-900 sm:text-4xl lg:text-[2.75rem]">
                {siteConfig.technical.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                {siteConfig.technical.description}
              </p>
              <div className="mt-8 space-y-3">
                {[
                  { code: "STORAGE", text: "Draft and private notes live in localStorage" },
                  { code: "BOUNDARY", text: "No /api routes, server logic or database" },
                  { code: "PRIVACY", text: "Nothing is uploaded from this browser build" },
                ].map((item) => (
                  <div
                    key={item.code}
                    className="flex items-center gap-4 border-b border-navy-100 pb-3 text-sm"
                  >
                    <span className="tech-label w-24 shrink-0 text-coral-600">
                      {item.code}
                    </span>
                    <span className="text-navy-900">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-navy-800 bg-navy-900 shadow-soft">
              <div className="flex items-center justify-between border-b border-navy-700 px-5 py-3">
                <span className="flex items-center gap-2 tech-label text-ivory-200/80">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  LOCAL STORAGE SCHEMA
                </span>
                <span className="tech-label text-ivory-200/45">BROWSER</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-ivory-200/85 sm:p-6 sm:text-[13px]">
                <code>{siteConfig.technical.code}</code>
              </pre>
              <div className="border-t border-navy-700 px-5 py-3 font-mono text-[11px] text-ivory-200/50">
                {siteConfig.technical.footer}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles — typographic columns, no card grid */}
      <section id="why" className="border-b border-navy-100 bg-canvas py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr]">
            <div>
              <p className="tech-label text-coral-600">PRINCIPLES</p>
              <h2 className="mt-4 max-w-xs text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-navy-900 sm:text-3xl">
                Built for culture,{" "}
                <span className="font-display font-normal italic text-cobalt-600">
                  not just vocabulary
                </span>
              </h2>
            </div>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[
                {
                  icon: Compass,
                  title: "Context first",
                  body: "Interpretations consider register, setting and intended meaning.",
                },
                {
                  icon: ShieldCheck,
                  title: "Honest about uncertainty",
                  body: "No invented origins or confident guesses when meaning is unclear.",
                },
                {
                  icon: Globe2,
                  title: "African-built",
                  body: "Starting with Nigerian languages and expanding across the continent.",
                },
                {
                  icon: Sparkles,
                  title: "Reviewed quality",
                  body: "Language pairs are evaluated with competent speakers, not assumed equal.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border-t border-navy-900 pt-5"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-coral-600" aria-hidden="true" />
                      <span className="tech-label text-muted/60">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-20 bg-ivory-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={siteConfig.plans.eyebrow}
            title={siteConfig.plans.title}
            description={siteConfig.plans.description}
            align="center"
          />
          <div className="mt-12 overflow-hidden rounded-lg border border-navy-100 bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <caption className="sr-only">
                  Comparison of Free and Premium plan capabilities
                </caption>
                <thead className="border-b border-navy-900 bg-ivory-100 text-navy-900">
                  <tr>
                    <th scope="col" className="tech-label px-5 py-4">
                      Capability
                    </th>
                    <th scope="col" className="tech-label px-5 py-4">
                      Free
                    </th>
                    <th scope="col" className="tech-label px-5 py-4">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {PLAN_COMPARISON.map((row) => (
                    <tr key={row.capability} className="hover:bg-ivory-50">
                      <th
                        scope="row"
                        className="px-5 py-4 font-medium text-navy-900"
                      >
                        {row.capability}
                      </th>
                      <td className="px-5 py-4 text-muted">{row.free}</td>
                      <td className="px-5 py-4 font-medium text-cobalt-700">
                        {row.premium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy-100 bg-canvas px-5 py-4 text-xs text-muted">
              <p>
                Prices, limits and allowances are configured by the service
                operator — not hardcoded in this app.
              </p>
              <Link
                href="/pricing"
                className="font-semibold text-cobalt-700 hover:underline"
              >
                Plan details <ArrowRight className="inline h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-navy-100 bg-canvas py-20 sm:py-28"
      >
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow={siteConfig.faqs.eyebrow}
            title={siteConfig.faqs.title}
            align="center"
          />
          <div className="mt-10 divide-y divide-navy-100 border-y border-navy-100">
            {FAQS.map((faq, index) => (
              <details
                key={faq.question}
                className="group py-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500">
                  <span className="flex items-start gap-4">
                    <span className="tech-label mt-1 text-coral-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base">{faq.question}</span>
                  </span>
                  <span
                    className="font-mono text-lg font-normal text-cobalt-600 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-9 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-ivory-100 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rule-grid-dark opacity-60"
        />
        <Container className="relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="tech-label text-coral-300">
              {siteConfig.cta.eyebrow}
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl">
              {siteConfig.cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory-200/75">
              {siteConfig.cta.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/translator"
                className={buttonStyles("coral", "lg")}
              >
                Open Translator
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#platform"
                className={buttonStyles("outline", "lg") + " !border-navy-700 !text-ivory-100 hover:!border-coral-300 hover:!bg-navy-800 hover:!text-ivory-100"}
              >
                Explore capabilities
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
