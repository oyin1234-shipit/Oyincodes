"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { MeaningBreakdown } from "@/components/features/meaning-breakdown";
import { LANGUAGE_MAP, type LanguageCode } from "@/lib/languages";
import type { TranslateResult } from "@/lib/translate-validation";

interface Situation {
  id: string;
  label: string;
  text: string;
}

interface ContextExample {
  id: string;
  language: LanguageCode;
  expression: string;
  situations: readonly [Situation, Situation];
}

/**
 * Only source expressions and neutral scenario prompts are authored here.
 * Every interpretation is fetched live from /api/translate — nothing is hardcoded.
 */
const EXAMPLES: readonly ContextExample[] = [
  {
    id: "yo-bawo",
    language: "yo",
    expression: "Bawo ni",
    situations: [
      {
        id: "friends",
        label: "Situation 01",
        text: "Greeting a friend you have not seen in a while.",
      },
      {
        id: "illness",
        label: "Situation 02",
        text: "Checking on a relative who has been ill.",
      },
    ],
  },
  {
    id: "ha-sannu",
    language: "ha",
    expression: "Sannu",
    situations: [
      {
        id: "arrival",
        label: "Situation 01",
        text: "Welcoming someone after a long journey.",
      },
      {
        id: "loss",
        label: "Situation 02",
        text: "Speaking to someone who has lost a loved one.",
      },
    ],
  },
  {
    id: "pcm-whine",
    language: "pcm",
    expression: "You dey whine me?",
    situations: [
      {
        id: "joke",
        label: "Situation 01",
        text: "A friend says something you find hard to believe.",
      },
      {
        id: "complaint",
        label: "Situation 02",
        text: "Someone is loudly complaining at you.",
      },
    ],
  },
] as const;

type Entry =
  | { status: "loading" }
  | { status: "done"; result: TranslateResult }
  | { status: "error"; error: string };

function keyFor(exampleId: string, situationId: string) {
  return `${exampleId}:${situationId}`;
}

export function ContextExamples() {
  const [activeId, setActiveId] = useState<string>(EXAMPLES[0].id);
  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const entriesRef = useRef<Record<string, Entry>>({});
  const controllers = useRef<Map<string, AbortController>>(new Map());

  entriesRef.current = entries;

  const active = EXAMPLES.find((example) => example.id === activeId) ?? EXAMPLES[0];

  function load(example: ContextExample, situation: Situation): Promise<void> {
    const key = keyFor(example.id, situation.id);
    controllers.current.get(key)?.abort();
    const controller = new AbortController();
    controllers.current.set(key, controller);
    setEntries((current) => ({ ...current, [key]: { status: "loading" } }));

    return fetch("/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        source: example.language,
        target: "en",
        text: example.expression,
        includeContext: true,
        situation: situation.text,
      }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = (await response.json()) as TranslateResult & { error?: string };
        if (!response.ok) {
          throw new Error(
            data.error || "Interpretation could not be completed. Try again shortly.",
          );
        }
        return data;
      })
      .then((result) => {
        setEntries((current) => ({ ...current, [key]: { status: "done", result } }));
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setEntries((current) => ({
          ...current,
          [key]: {
            status: "error",
            error:
              error instanceof Error && error.message
                ? error.message
                : "The interpretation service could not be reached.",
          },
        }));
      })
      .finally(() => {
        if (controllers.current.get(key) === controller) {
          controllers.current.delete(key);
        }
      });
  }

  useEffect(() => {
    let cancelled = false;
    async function loadMissing() {
      // One request at a time keeps the demo gentle on the shared translation service.
      for (const situation of active.situations) {
        if (cancelled) return;
        if (!entriesRef.current[keyFor(active.id, situation.id)]) {
          await load(active, situation);
        }
      }
    }
    void loadMissing();
    return () => {
      cancelled = true;
    };
    // Only run when the chosen expression changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  useEffect(() => {
    const inFlight = controllers.current;
    return () => {
      for (const controller of inFlight.values()) controller.abort();
      inFlight.clear();
    };
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.7fr] lg:gap-14">
      <div>
        <p className="tech-label text-coral-300">CHOOSE AN EXPRESSION</p>
        <div className="mt-5 border-t border-navy-700">
          {EXAMPLES.map((example, index) => {
            const selected = example.id === active.id;
            return (
              <button
                key={example.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(example.id)}
                className={`flex w-full items-baseline justify-between gap-4 border-b border-navy-700 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-300 ${
                  selected ? "text-ivory-100" : "text-ivory-200/60 hover:text-ivory-100"
                }`}
              >
                <span>
                  <span className="tech-label block text-coral-300">
                    {String(index + 1).padStart(2, "0")} ·{" "}
                    {LANGUAGE_MAP[example.language].name.toUpperCase()}
                  </span>
                  <span className="mt-1.5 block font-display text-2xl italic">
                    {example.expression}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    selected ? "bg-coral-400" : "bg-navy-700"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {active.situations.map((situation) => {
          const key = keyFor(active.id, situation.id);
          const entry = entries[key];
          return (
            <div
              key={`${active.id}-${situation.id}`}
              className="border-t-2 border-cobalt-400 pt-5"
            >
              <p className="tech-label text-cobalt-300">{situation.label}</p>
              <p className="mt-2 text-sm text-ivory-200/75">{situation.text}</p>
              <p className="mt-5 font-display text-3xl italic leading-snug text-ivory-100">
                {active.expression}
              </p>

              <div className="mt-4 min-h-[12rem]" aria-live="polite">
                {!entry || entry.status === "loading" ? (
                  <div className="flex items-center gap-3 pt-4 text-sm text-ivory-200/70">
                    <Loader2
                      className="h-4 w-4 animate-spin text-cobalt-300 motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    Reading this expression in context…
                  </div>
                ) : entry.status === "error" ? (
                  <div className="border-l-2 border-coral-400 pl-4 pt-2">
                    <p className="text-sm leading-relaxed text-coral-200">
                      {entry.error}
                    </p>
                    <button
                      type="button"
                      onClick={() => load(active, situation)}
                      className="mt-3 text-xs font-semibold text-ivory-100 underline underline-offset-4 hover:text-coral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-300"
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="tech-label text-ivory-200/50">TRANSLATION</p>
                    <p className="mt-2 text-lg font-semibold leading-snug text-ivory-100">
                      {entry.result.translation}
                    </p>
                    <MeaningBreakdown
                      result={entry.result}
                      surface="dark"
                      className="mt-4"
                    />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
