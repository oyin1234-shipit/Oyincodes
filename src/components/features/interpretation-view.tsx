"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Languages,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  EmptyState,
  UnavailablePanel,
} from "@/components/features/pending-service";
import { LANGUAGES } from "@/lib/languages";

export type InterpretationMode = "slang" | "proverbs";

const CONFIG = {
  slang: {
    backHref: "/",
    title: "AI Slang Interpreter",
    description:
      "Understand African slang, informal expressions and everyday phrases based on context, not literal word definitions.",
    fieldLabel: "Slang expression or informal phrase",
    placeholder:
      "Expression input will be enabled when contextual interpretation is connected…",
    unavailableTitle: "Contextual slang interpretation is not connected yet",
    unavailableDescription:
      "The interface is ready, but no interpretation model or reviewed slang dataset is connected. No meanings, example sentences or usage notes are generated or invented here.",
    plannedFields: [
      "Detected language, register and formality level",
      "Contextual meaning separated from the literal wording",
      "Formal and informal usage notes with example sentences",
      "Alternative expressions and explicit uncertainty notes",
    ],
    emptyTitle: "No slang interpretation shown",
    emptyDescription:
      "Once connected, results will include contextual meaning, usage register and confidence or uncertainty notes reviewed for the language pair.",
  },
  proverbs: {
    backHref: "/",
    title: "African Proverb Interpreter",
    description:
      "Explore the literal wording, deeper interpretation and cultural context of African proverbs without invented origin claims.",
    fieldLabel: "Proverb or saying",
    placeholder:
      "Proverb input will be enabled when contextual interpretation is connected…",
    unavailableTitle: "Proverb interpretation is not connected yet",
    unavailableDescription:
      "The interface is ready, but no interpretation model or speaker-reviewed proverb corpus is connected. No origin, cultural attribution or meaning is fabricated here.",
    plannedFields: [
      "Original wording and English translation",
      "Literal meaning separated from cultural interpretation",
      "Evidence-based cultural context without invented origin claims",
      "Guidance on appropriate situations for use",
    ],
    emptyTitle: "No proverb interpretation shown",
    emptyDescription:
      "Once connected, results will distinguish literal translation from interpretation and clearly flag any unverified cultural claims.",
  },
} as const;

export function InterpretationView({ mode }: { mode: InterpretationMode }) {
  const config = CONFIG[mode];
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href={config.backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · External API required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          {config.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {config.description}
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title={config.unavailableTitle}
            description={config.unavailableDescription}
            details={config.plannedFields}
          />

          <Card className="p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <MessageSquareQuote
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              {mode === "slang" ? "Analyse an expression" : "Explore a proverb"}
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5 sm:col-span-1">
                <label
                  htmlFor="interpretation-language"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Language
                </label>
                <select
                  id="interpretation-language"
                  disabled
                  title="External interpretation service required"
                  className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm font-medium text-muted"
                >
                  <option value="auto">Auto-detect</option>
                  {LANGUAGES.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} — {language.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="interpretation-input"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  {config.fieldLabel}
                </label>
                <textarea
                  id="interpretation-input"
                  rows={3}
                  disabled
                  placeholder={config.placeholder}
                  title="External interpretation service required"
                  className="w-full resize-y rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm text-navy-900 placeholder:text-muted/70"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted">
                Input and analysis are disabled until the service is
                connected and reviewed.
              </p>
              <Button
                type="button"
                variant="primary"
                disabled
                title="External interpretation service required"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {mode === "slang" ? "Interpret expression" : "Interpret proverb"}
              </Button>
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <BookOpen
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Interpretation
            </h2>
            <div className="mt-4">
              <EmptyState
                title={config.emptyTitle}
                description={config.emptyDescription}
              />
            </div>
          </Card>

          <Alert tone="info" title="Context and uncertainty come first">
            Slang, idioms and proverbs carry meaning that depends on region,
            speaker and situation. Interpretations will be marked uncertain
            where evidence is limited, rather than presented as definitive.
          </Alert>

          <div className="flex flex-wrap gap-3">
            <Link href="/translator" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline">
              <Languages className="h-4 w-4" aria-hidden="true" />
              Use text translation
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href={mode === "slang" ? "/proverbs" : "/slang"}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline"
            >
              {mode === "slang" ? "Explore proverbs" : "Explore slang"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
