"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  History,
  Lock,
  Search,
  Trash2,
} from "lucide-react";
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

export function HistoryView() {
  const { notes, hydrated, toggleSaved, remove, clear } = useLocalNotes();
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? notes.filter(
        (note) =>
          note.sourceText.toLowerCase().includes(normalized) ||
          note.comment.toLowerCase().includes(normalized),
      )
    : notes;

  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to dashboard
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral">Browser-only · Local storage</Badge>
        <h1 className="mt-4 flex items-center gap-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          <History className="h-7 w-7 text-navy-700" aria-hidden="true" />
          Translation history
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Review your private local notes, filter by text and save or delete
          entries. AI translation history is not stored.
        </p>
      </div>

      <div className="mt-8 max-w-5xl space-y-6">
        <UnavailablePanel
          title="AI translation history is not stored"
          description="Live translation runs server-side, but translations are not saved to an account or database. The list below contains only notes you chose to save locally in this browser."
          details={[
            "Search and filter your local notes",
            "Save entries to your local collection",
            "Delete individual notes or clear local storage",
          ]}
        />

        <Card className="p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search local notes"
                placeholder="Search local notes…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                disabled={notes.length === 0}
                className="w-full rounded-xl border border-navy-200 bg-ivory-50 py-2.5 pl-10 pr-3 text-sm text-navy-900 placeholder:text-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-500 disabled:cursor-not-allowed"
              />
            </div>
            <button
              type="button"
              disabled={notes.length === 0}
              onClick={clear}
              className={buttonStyles("outline", "sm")}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear history
            </button>
          </div>

          <div className="mt-5">
            {!hydrated ? (
              <p className="py-8 text-center text-sm text-muted">
                Reading local browser storage…
              </p>
            ) : filtered.length === 0 ? (
              <EmptyState
                title={notes.length === 0 ? "No local notes to display" : "No matching notes"}
                description={
                  notes.length === 0
                    ? "Save a private note from the translator to see it here. No sample entries or inferred usage counts are shown."
                    : "Try a different search term."
                }
                action={
                  <Link
                    href="/translator"
                    className={buttonStyles("primary", "sm")}
                  >
                    Open Translator
                  </Link>
                }
              />
            ) : (
              <ul className="divide-y divide-navy-100">
                {filtered.map((note) => (
                  <li
                    key={note.id}
                    className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="whitespace-pre-wrap break-words text-sm font-medium text-navy-900">
                        {note.sourceText}
                      </p>
                      {note.comment ? (
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {note.comment}
                        </p>
                      ) : null}
                      <p className="tech-label mt-2 text-muted/70">
                        {getLanguageName(note.sourceLanguage)} →{" "}
                        {getLanguageName(note.targetLanguage)} · RATING{" "}
                        {note.rating}/5 ·{" "}
                        {new Date(note.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSaved(note.id, !note.saved)}
                        className={buttonStyles("outline", "sm")}
                        title={note.saved ? "Remove from saved" : "Save note"}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${note.saved ? "fill-coral-500 text-coral-600" : ""}`}
                          aria-hidden="true"
                        />
                        {note.saved ? "Saved" : "Save"}
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(note.id)}
                        className={buttonStyles("ghost", "sm")}
                        title="Delete this local note"
                        aria-label="Delete this local note"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>

        <p className="flex items-center gap-2 text-xs text-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Notes are stored only in this browser&apos;s local storage and are
          never uploaded. Clear browser data to remove them permanently.
        </p>
      </div>
    </Container>
  );
}
