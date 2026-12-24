"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  FolderPlus,
  Star,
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

export function SavedView() {
  const { notes, hydrated, toggleSaved, remove } = useLocalNotes();
  const saved = notes.filter((note) => note.saved);

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard permission denied; user can select the text manually.
    }
  }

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
          <Bookmark className="h-7 w-7 text-navy-700" aria-hidden="true" />
          Saved translations
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Keep notes you want to revisit in this browser, with quick copy and
          review controls. Synced saved translations require an external backend.
        </p>
      </div>

      <div className="mt-8 max-w-5xl space-y-6">
        <UnavailablePanel
          title="Synced saved translations are not available in this browser-only build"
          description="Saving AI translations across devices requires an external service. The collection below contains only notes you saved locally in this browser; no saved translations are simulated."
          details={[
            "Save and unsave local notes",
            "Copy, review or remove saved entries",
            "Cross-device collections when a backend is connected",
          ]}
        />

        <Card className="p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <Star className="h-4 w-4 text-coral-600" aria-hidden="true" />
              My collection
            </div>
            <span className="tech-label text-muted/70">
              {hydrated
                ? `${saved.length} LOCAL ITEM${saved.length === 1 ? "" : "S"}`
                : "READING STORAGE"}
            </span>
          </div>

          <div className="mt-5">
            {!hydrated ? (
              <p className="py-8 text-center text-sm text-muted">
                Reading local browser storage…
              </p>
            ) : saved.length === 0 ? (
              <EmptyState
                title="No saved local notes"
                description="Save a private note from the translator, then mark it as saved from the local activity page."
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
                {saved.map((note) => (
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
                        {getLanguageName(note.targetLanguage)} · LOCAL NOTE
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(note.sourceText)}
                        className={buttonStyles("outline", "sm")}
                      >
                        {<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaved(note.id, false)}
                        className={buttonStyles("outline", "sm")}
                        title="Remove from saved"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Unsave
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

          {saved.length > 0 ? (
            <div className="mt-4 flex items-center gap-2 border-t border-navy-100 pt-4 text-xs text-muted">
              <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Collections stay in local storage until a synced backend is
              connected.
            </div>
          ) : null}
        </Card>
      </div>
    </Container>
  );
}
