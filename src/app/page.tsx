import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Compass,
  HeartHandshake,
  Languages,
  MessageCircle,
  Mic,
  Volume2,
} from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContextExamples } from "@/components/features/context-examples";
import { TranslationPanel } from "@/components/features/translation-panel";
import { siteConfig } from "@/config/site";
import { LANGUAGES } from "@/lib/languages";

const UNDERSTAND_ITEMS = [
  { ...siteConfig.understand.items[0], icon: BookOpen },
  { ...siteConfig.understand.items[1], icon: MessageCircle },
  { ...siteConfig.understand.items[2], icon: Compass },
] as const;

const ROADMAP = [
  {
    title: "Voice experiences",
    description: "Speech input and playback once verified speech services are connected.",
    icon: Mic,
    href: "/voice",
  },
  {
    title: "Pronunciation support",
    description: "Approximate pronunciation guidance, clearly labelled as such.",
    icon: Volume2,
    href: "/pronunciation",
  },
  {
    title: "Image-based exploration",
    description: "Read text from signs or menus, then explore what it means.",
    icon: Camera,
    href: "/image",
  },
  {
    title: "Conversation assistance",
    description: "Follow original and translated messages side by side.",
    icon: HeartHandshake,
    href: "/conversation",
  },
  {
    title: "Personal collections",
    description: "Keep expressions you want to return to, starting with local notes.",
    icon: Languages,
    href: "/saved",
  },
] as const;

const FAQS = [
  {
    question: "What is Verbball?",
    answer:
      "Verbball by Oyincodes is a context-aware African language workspace. It helps you move beyond word-for-word translation to understand tone, register and what an expression means in a given situation.",
  },
  {
    question: "Which languages are featured?",
    answer:
      "Yoruba, Igbo, Hausa, Nigerian Pidgin and English. Live text translation runs for all five, and meaning is interpreted through a server-side API rather than a fixed phrasebook.",
  },
  {
    question:
      "What makes contextual interpretation different from literal translation?",
    answer:
      "Literal translation maps words one by one. Contextual interpretation also considers idiom, tone and the situation, and states uncertainty instead of presenting a guess as fact.",
  },
  {
    question: "Can one expression have multiple meanings?",
    answer:
      "Yes. A greeting, proverb or informal phrase can shift with who is speaking, where and why. The “Same words, different meaning” section shows the same expression in two situations.",
  },
  {
    question: "Does meaning change by region or situation?",
    answer:
      "It can. Region, relationship and setting all affect how words land. Interpretations here are machine-generated and not speaker-reviewed, so treat them as a starting point.",
  },
  {
    question: "Who is Verbball designed for?",
    answer:
      "Anyone learning, reading or navigating everyday African-language expressions — from curious learners to people who want a clearer sense of what a message really conveys.",
  },
  {
    question: "Which features are planned?",
    answer:
      "Voice, pronunciation, image-based text exploration, conversation assistance and personal collections. They are labelled as planned and are not presented as working controls.",
  },
] as const;

export default function LandingPage() {
  return (
    <>
      {/* Hero + live translator workspace */}
      <section className="relative overflow-hidden border-b border-navy-100 bg-ivory-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rule-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
        />
        <Container className="relative pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24">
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
                <Link href="#translator" className={buttonStyles("primary", "lg")}>
                  {siteConfig.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="#how-it-works" className={buttonStyles("outline", "lg")}>
                  {siteConfig.hero.secondaryCta}
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} className="mt-14 sm:mt-16">
            <div
              id="translator"
              className="flex scroll-mt-24 items-center justify-between border-b border-navy-900 pb-3"
            >
              <span className="tech-label text-navy-900">
                THE TRANSLATOR WORKSPACE
              </span>
              <span className="tech-label hidden text-muted/75 sm:inline">
                NO ACCOUNT REQUIRED
              </span>
            </div>
            <div className="mt-6">
              <TranslationPanel compact />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Signature section — same expression, two situations, live results */}
      <section
        id="context"
        className="relative scroll-mt-20 overflow-hidden bg-navy-900 py-20 text-ivory-100 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rule-grid-dark opacity-60"
        />
        <Container className="relative">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="tech-label text-coral-300">
                {siteConfig.context.eyebrow}
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl">
                {siteConfig.context.title}
              </h2>
            </div>
            <div>
              <p className="max-w-md text-sm leading-relaxed text-ivory-200/75 sm:text-base">
                {siteConfig.context.description}
              </p>
              <p className="tech-label mt-4 text-cobalt-300">
                {siteConfig.context.disclaimer}
              </p>
            </div>
          </div>

          <div className="mt-12 sm:mt-16">
            <ContextExamples />
          </div>
        </Container>
      </section>

      {/* What Verbball helps you understand — three focused typographic columns */}
      <section
        id="understand"
        className="scroll-mt-20 border-b border-navy-100 bg-canvas py-20 sm:py-24"
      >
        <Container>
          <SectionHeading
            eyebrow={siteConfig.understand.eyebrow}
            title={siteConfig.understand.title}
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {UNDERSTAND_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-t-2 border-navy-900 pt-5"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                    <span className="tech-label text-coral-600">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Languages — typographic index, no flags as identifiers */}
      <section
        id="languages"
        className="scroll-mt-20 border-b border-navy-100 bg-ivory-50 py-14 sm:py-20"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="tech-label text-cobalt-600">
                {siteConfig.coverage.eyebrow}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                {siteConfig.coverage.note}
              </p>
              <Link
                href="/translator"
                className="link-underline mt-6 text-sm font-semibold text-cobalt-700"
              >
                Open the translator
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-1 border-t border-navy-100 sm:grid-cols-2 lg:grid-cols-1">
              {LANGUAGES.map((language, index) => (
                <li
                  key={language.code}
                  className="flex items-baseline justify-between gap-4 border-b border-navy-100 py-3.5"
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

      {/* How it works — three concise steps */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-b border-navy-100 bg-canvas py-20 sm:py-24"
      >
        <Container>
          <p className="tech-label text-coral-600">
            {siteConfig.howItWorks.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-navy-900 sm:text-4xl">
            {siteConfig.howItWorks.title}
          </h2>
          <ol className="mt-12 grid gap-8 border-t border-navy-900 pt-8 md:grid-cols-3 md:gap-10">
            {siteConfig.howItWorks.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col">
                <span className="font-display text-4xl italic leading-none text-cobalt-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Roadmap — restrained, clearly separated from live experiences */}
      <section
        id="roadmap"
        className="scroll-mt-20 bg-ivory-50 py-20 sm:py-24"
      >
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="tech-label text-cobalt-600">
                {siteConfig.roadmap.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.04em] text-navy-900 sm:text-4xl">
                {siteConfig.roadmap.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.roadmap.description}
            </p>
          </div>

          <ul className="mt-10 border-t border-navy-200">
            {ROADMAP.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="border-b border-navy-100">
                  <Link
                    href={item.href}
                    className="group grid gap-3 py-5 transition-colors hover:bg-ivory-100 sm:grid-cols-[2rem_1fr_auto] sm:items-center sm:gap-6 sm:px-3"
                  >
                    <Icon
                      className="h-4 w-4 text-muted transition-colors group-hover:text-cobalt-600"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{item.description}</p>
                    </div>
                    <span className="tech-label flex items-center gap-2 text-coral-600">
                      Planned
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-600"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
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
          <p className="mt-8 text-center text-sm text-muted">
            Questions or feedback?{" "}
            <a
              href={`mailto:${siteConfig.footer.supportEmail}`}
              className="link-underline font-semibold text-cobalt-700 hover:text-cobalt-600"
            >
              {siteConfig.footer.supportEmail}
            </a>
          </p>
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
              <Link href="/translator" className={buttonStyles("coral", "lg")}>
                Open Translator
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#languages"
                className={
                  buttonStyles("outline", "lg") +
                  " !border-navy-700 !text-ivory-100 hover:!border-coral-300 hover:!bg-navy-800 hover:!text-ivory-100"
                }
              >
                See the languages
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
