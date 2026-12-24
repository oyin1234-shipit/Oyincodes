import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Container } from "@/components/ui/container";
import { TranslationPanel } from "@/components/features/translation-panel";
import { FEATURED_PAIRS, getLanguageName } from "@/lib/languages";

export const metadata: Metadata = {
  title: "Translator",
  description:
    "Context-aware text translation workspace for Yoruba, Igbo, Hausa, Nigerian Pidgin and English.",
};

export default function TranslatorPage() {
  return (
    <Container className="py-10 sm:py-14 lg:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-cobalt-700 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="tech-label text-coral-600">01 / TRANSLATOR WORKSPACE</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-navy-900 sm:text-5xl lg:text-6xl">
            AI Text Translator
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Set a language pair, translate text through the server API and save private notes
            in this browser.
          </p>
        </div>
        <div className="border-l-2 border-coral-500 pl-5 text-sm leading-relaxed text-muted">
          Your draft and notes persist in local storage on this device only;
          translation runs server-side.
        </div>
      </div>

      <div className="mt-10 max-w-5xl space-y-8">
        <TranslationPanel />

        <Alert tone="info" title="Server-side translation connected">
          Live text translation and auto-detect run through a server-side
          route; the API key never reaches the browser. Speech playback,
          interpretation and accounts still require their own services.
        </Alert>

        <section className="border-t border-navy-900 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold tracking-tight text-navy-900">
              Language pairs in scope
            </h2>
            <span className="tech-label text-muted/70">
              QUALITY UNEVALUATED BY NATIVE SPEAKERS
            </span>
          </div>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PAIRS.map((pair) => (
              <li
                key={`${pair.source}-${pair.target}`}
                className="flex items-center justify-between gap-3 border-b border-navy-100 pb-3 text-sm font-medium text-navy-900"
              >
                <span>{getLanguageName(pair.source)}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-coral-600"
                  aria-hidden="true"
                />
                <span className="text-right">{getLanguageName(pair.target)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Support and confidence are configured per pair. Translation quality
            for African languages is not assumed to match English and will be
            evaluated with competent speakers.
          </p>
        </section>
      </div>
    </Container>
  );
}
