"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Languages,
  MessageCircle,
  Send,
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

export function ConversationView() {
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
          UI ready · External API required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Conversation Mode
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          A two-person conversation space that displays both original and
          translated messages so people speaking different languages can talk
          naturally.
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title="Conversation mode is not connected yet"
            description="The layout is ready, but the conversation service and persistence are not implemented. No messages can be sent, stored or translated here."
            details={[
              "Independent language selection for each speaker",
              "Original and translated messages shown together",
              "Typing input and, when verified, speech input",
              "Extended conversation history for eligible plans (configured by the external service)",
            ]}
          />

          <Card className="p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <MessageCircle
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Speaker languages
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="conversation-speaker-a"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Speaker A
                </label>
                <select
                  id="conversation-speaker-a"
                  disabled
                  title="External conversation service required"
                  className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm font-medium text-muted"
                >
                  {LANGUAGES.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} — {language.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="conversation-speaker-b"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Speaker B
                </label>
                <select
                  id="conversation-speaker-b"
                  disabled
                  title="External conversation service required"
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

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                aria-label="Message"
                disabled
                placeholder="Message input will be enabled when conversation mode is connected…"
                title="External conversation service required"
                className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm text-navy-900 placeholder:text-muted/70"
              />
              <Button
                type="button"
                variant="primary"
                disabled
                title="External conversation service required"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send
              </Button>
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <h2 className="text-base font-semibold text-navy-900">
              Conversation transcript
            </h2>
            <div className="mt-4">
              <EmptyState
                title="No messages yet"
                description="When enabled, each message will show the original text beside its translation, with clear separation of speakers and no invented dialogue."
              />
            </div>
          </Card>

          <Alert tone="info" title="Plans and speech input are not configured">
            Extended conversation history depends on server-configured
            plans, and speech input depends on language-gated STT/TTS
            testing. Neither prices, numeric limits nor verified speech
            languages are hardcoded here.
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
