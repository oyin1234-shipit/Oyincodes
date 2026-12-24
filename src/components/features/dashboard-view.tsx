"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Clock,
  History,
  Languages,
  LockKeyhole,
  Settings2,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  EmptyState,
  UnavailablePanel,
} from "@/components/features/pending-service";
import { useLocalNotes } from "@/hooks/use-local-notes";
import { getLanguageName } from "@/lib/languages";

export function DashboardView() {
  const { notes, hydrated } = useLocalNotes();
  const savedCount = notes.filter((note) => note.saved).length;
  const recent = notes.slice(0, 3);

  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <Badge tone="coral">Browser-only · Local storage</Badge>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
            Your dashboard
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            A personal space for local notes, saved items, preferences and
            planned account features.
          </p>
        </div>
        <Link href="/translator" className={buttonStyles("primary", "md")}>
          <Languages className="h-4 w-4" aria-hidden="true" />
          Open Translator
        </Link>
      </div>

      <div className="mt-8 space-y-6">
        <UnavailablePanel
          title="Accounts and synced data require an external backend"
          description="This browser-only build has no authentication or remote database. No sign-in state, AI translation history, synced saved items or usage figures are displayed or invented."
          details={[
            "Sign in or create an account when an authentication service is available",
            "Review and delete your translation history",
            "Save and organise translations across devices",
          ]}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="flex flex-col justify-between p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <LockKeyhole
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Account
            </div>
            <p className="mt-3 text-sm text-muted">
              Not signed in. Accounts require an external authentication backend.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/login" className={buttonStyles("outline", "sm")}>
                Log in
              </Link>
              <Link
                href="/register"
                className={buttonStyles("ghost", "sm")}
              >
                Create account
              </Link>
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <History
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Local notes
            </div>
            <p className="mt-3 text-sm text-muted">
              {hydrated
                ? `${notes.length} private note${notes.length === 1 ? "" : "s"} stored in this browser.`
                : "Reading local browser storage…"}
            </p>
            <Link
              href="/history"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:underline"
            >
              View local activity
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Card>

          <Card className="flex flex-col justify-between p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <Bookmark
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Saved items
            </div>
            <p className="mt-3 text-sm text-muted">
              {hydrated
                ? `${savedCount} saved local note${savedCount === 1 ? "" : "s"} in this browser.`
                : "Reading local browser storage…"}
            </p>
            <Link
              href="/saved"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:underline"
            >
              View saved page
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <Clock className="h-4 w-4 text-navy-700" aria-hidden="true" />
              Recent local activity
            </h2>
            <div className="mt-4">
              {recent.length === 0 ? (
                <EmptyState
                  title="No local notes yet"
                  description="Save a private note from the translator to see it here. AI translation history is not stored."
                  action={
                    <Link
                      href="/translator"
                      className={buttonStyles("outline", "sm")}
                    >
                      Open Translator
                    </Link>
                  }
                />
              ) : (
                <ul className="divide-y divide-navy-100">
                  {recent.map((note) => (
                    <li key={note.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="truncate text-sm font-medium text-navy-900">
                        {note.sourceText}
                      </p>
                      <p className="mt-1 tech-label text-muted/75">
                        {getLanguageName(note.sourceLanguage)} →{" "}
                        {getLanguageName(note.targetLanguage)} · LOCAL NOTE
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <Settings2
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Plan &amp; preferences
            </h2>
            <div className="mt-4 space-y-3">
              <EmptyState
                title="No usage or plan figures shown"
                description="Allowances, usage enforcement, subscription status and payment checkout require an external backend. No prices or numeric limits are hardcoded."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    <Link
                      href="/pricing"
                      className={buttonStyles("outline", "sm")}
                    >
                      Compare plans
                    </Link>
                    <Link
                      href="/checkout"
                      className={buttonStyles("ghost", "sm")}
                    >
                      Checkout status
                    </Link>
                  </div>
                }
              />
              <Alert tone="info" title="Usage and billing pending">
                No translation requests are counted or limited in this browser
                build. No payment can be made until external billing is
                connected.
              </Alert>
              <Alert tone="info" title="Privacy by design">
                Your translator draft and notes stay in this browser&apos;s
                local storage. Nothing is uploaded to verbball.
              </Alert>
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
