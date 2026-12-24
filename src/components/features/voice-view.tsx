"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Languages,
  Mic,
  ShieldAlert,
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

export function VoiceView() {
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · External speech API required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Voice Translation
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Speak a sentence and receive a translation, enabled only for languages
          whose speech recognition has passed quality testing.
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title="Voice translation is not connected yet"
            description="No speech-to-text or text-to-speech provider is connected, and no language has passed speech quality testing. Microphone access is never requested and no transcript or audio is produced."
            details={[
              "Recording controls with explicit microphone permission",
              "Speech-to-text restricted to verified languages only",
              "Translation of recognised speech through the tested AI adapter",
              "Text-to-speech playback only where voice quality is verified",
            ]}
          />

          <Card className="p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <Mic className="h-4 w-4 text-navy-700" aria-hidden="true" />
              Record &amp; translate
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="voice-source"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Spoken language
                </label>
                <select
                  id="voice-source"
                  disabled
                  title="No language has passed speech quality testing yet"
                  className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm font-medium text-muted"
                >
                  {LANGUAGES.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} — Unverified for speech
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="voice-target"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Translate to
                </label>
                <select
                  id="voice-target"
                  disabled
                  title="No language has passed speech quality testing yet"
                  className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm font-medium text-muted"
                >
                  {LANGUAGES.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} — {language.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted">
                Recording is disabled until speech recognition is verified
                per language.
              </p>
              <Button
                type="button"
                variant="primary"
                disabled
                title="External speech service required"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                Start recording
              </Button>
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <h2 className="text-base font-semibold text-navy-900">
              Transcript &amp; playback
            </h2>
            <div className="mt-4">
              <EmptyState
                title="No transcript or audio shown"
                description="Once connected, recognised speech will be shown for review and translated using the tested AI adapter. Playback will be offered only for verified voices."
              />
            </div>
          </Card>

          <Alert tone="info" title="Quality-gated by language">
            <p className="flex items-start gap-2">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-700"
                aria-hidden="true"
              />
              <span>
                Speech recognition quality varies greatly across Yoruba,
                Igbo, Hausa and Nigerian Pidgin. Every language is marked
                unverified until tested with competent speakers; this page
                never claims unsupported speech capability.
              </span>
            </p>
          </Alert>

          <Link
            href="/translator"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            Use text translation instead
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Container>
  );
}
