"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  Copy,
  Eraser,
  Loader2,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LanguageSelect,
  type SourceLanguageValue,
} from "@/components/features/language-select";
import { MeaningBreakdown } from "@/components/features/meaning-breakdown";
import { useLocalNotes } from "@/hooks/use-local-notes";
import {
  DEFAULT_DRAFT,
  readDraft,
  writeDraft,
} from "@/lib/browser-storage";
import { LANGUAGE_MAP, type LanguageCode } from "@/lib/languages";
import { MAX_TRANSLATION_CHARS } from "@/lib/schemas";
import type { TranslateResult } from "@/lib/translate-validation";

type Notice = {
  tone: "info" | "warning";
  title: string;
  body: string;
};

type ServiceStatus = "checking" | "ready" | "unavailable";

interface TranslationPanelProps {
  initialSource?: LanguageCode;
  initialTarget?: LanguageCode;
  compact?: boolean;
}

/** Source expressions only — interpretations always come from the live API. */
const EXAMPLE_EXPRESSIONS: readonly {
  source: LanguageCode;
  label: string;
  text: string;
}[] = [
  { source: "yo", label: "Yoruba · Bawo ni", text: "Bawo ni" },
  { source: "pcm", label: "Pidgin · How you dey?", text: "How you dey?" },
  { source: "ha", label: "Hausa · Sannu", text: "Sannu" },
] as const;

export function TranslationPanel({
  initialSource = DEFAULT_DRAFT.source as LanguageCode,
  initialTarget = DEFAULT_DRAFT.target,
  compact = false,
}: TranslationPanelProps) {
  const [source, setSource] = useState<SourceLanguageValue>(initialSource);
  const [target, setTarget] = useState<LanguageCode>(initialTarget);
  const [text, setText] = useState("");
  const [includeContext, setIncludeContext] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [serviceStatus, setServiceStatus] = useState<ServiceStatus>("checking");
  const [isTranslating, setIsTranslating] = useState(false);
  const [result, setResult] = useState<TranslateResult | null>(null);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedTranslation, setCopiedTranslation] = useState(false);
  const [swapTurns, setSwapTurns] = useState(0);

  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSaved, setFeedbackSaved] = useState(false);
  const { add } = useLocalNotes();

  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTranslationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const translateAbort = useRef<AbortController | null>(null);

  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      setSource(draft.source);
      setTarget(draft.target);
      setText(draft.text);
      setIncludeContext(draft.includeContext);
    }
    setDraftHydrated(true);

    const controller = new AbortController();
    fetch("/api/status", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { translation?: { available?: boolean } } | null) => {
        setServiceStatus(data?.translation?.available ? "ready" : "unavailable");
      })
      .catch(() => {
        if (!controller.signal.aborted) setServiceStatus("unavailable");
      });

    return () => {
      controller.abort();
      translateAbort.current?.abort();
      if (copyTimer.current) clearTimeout(copyTimer.current);
      if (copyTranslationTimer.current) clearTimeout(copyTranslationTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!draftHydrated) return;
    writeDraft({ source, target, text, includeContext });
  }, [draftHydrated, source, target, text, includeContext]);

  function invalidateResult() {
    setResult(null);
    setTranslationError(null);
  }

  function handleSourceChange(value: SourceLanguageValue) {
    if (value === target) {
      setNotice({
        tone: "info",
        title: "Choose a different source language",
        body: "Source and target languages must differ.",
      });
      return;
    }
    setSource(value);
    setNotice(null);
    invalidateResult();
  }

  function handleTargetChange(value: LanguageCode) {
    if (value === source) {
      setNotice({
        tone: "info",
        title: "Choose a different target language",
        body: "Source and target languages must differ.",
      });
      return;
    }
    setTarget(value);
    setNotice(null);
    invalidateResult();
  }

  function handleExample(example: (typeof EXAMPLE_EXPRESSIONS)[number]) {
    setSource(example.source);
    setTarget("en");
    setText(example.text);
    setNotice(null);
    invalidateResult();
  }

  function handleSwap() {
    if (source === "auto") {
      setNotice({
        tone: "info",
        title: "Choose a source language first",
        body: "Languages cannot be swapped while Auto-detect is selected.",
      });
      return;
    }
    setSource(target);
    setTarget(source);
    setSwapTurns((turns) => turns + 1);
    setNotice(null);
    invalidateResult();
  }

  function handleClear() {
    setText("");
    setNotice(null);
    setCopied(false);
    setCopiedTranslation(false);
    setFeedbackOpen(false);
    setFeedbackSaved(false);
    setFeedbackText("");
    invalidateResult();
  }

  async function handleCopy() {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice({
        tone: "warning",
        title: "Could not copy",
        body: "Your browser blocked clipboard access. Select the text and copy it manually.",
      });
    }
  }

  async function handleCopyTranslation() {
    if (!result?.translation) return;
    try {
      await navigator.clipboard.writeText(result.translation);
      setCopiedTranslation(true);
      if (copyTranslationTimer.current)
        clearTimeout(copyTranslationTimer.current);
      copyTranslationTimer.current = setTimeout(
        () => setCopiedTranslation(false),
        2000,
      );
    } catch {
      setNotice({
        tone: "warning",
        title: "Could not copy",
        body: "Your browser blocked clipboard access. Select the translation and copy it manually.",
      });
    }
  }

  async function handleTranslate() {
    if (!text.trim() || serviceStatus !== "ready" || isTranslating) return;
    translateAbort.current?.abort();
    const controller = new AbortController();
    translateAbort.current = controller;
    setIsTranslating(true);
    setTranslationError(null);
    setResult(null);

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source, target, text: text.trim(), includeContext }),
        signal: controller.signal,
      });
      const data = (await response.json()) as TranslateResult & { error?: string };
      if (!response.ok) {
        setTranslationError(
          data.error || "Translation could not be completed. Try again shortly.",
        );
        return;
      }
      setResult(data);
    } catch {
      if (controller.signal.aborted) return;
      setTranslationError(
        "The translation service could not be reached. Try again shortly.",
      );
    } finally {
      if (!controller.signal.aborted) setIsTranslating(false);
    }
  }

  function handleFeedbackSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    add({
      sourceLanguage: source,
      targetLanguage: target,
      sourceText: text.trim(),
      comment: feedbackText.trim(),
      rating,
    });
    setFeedbackSaved(true);
    setFeedbackText("");
  }

  const serviceLabel =
    serviceStatus === "ready"
      ? "Live server API"
      : serviceStatus === "checking"
        ? "Checking service"
        : "External API required";

  return (
    <div className="overflow-hidden rounded-lg border border-navy-200 bg-surface shadow-subtle">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 bg-ivory-50 px-4 py-3 sm:px-6">
        <span className="tech-label text-navy-900">
          WORKSPACE / TEXT TRANSLATION
        </span>
        <Badge tone={serviceStatus === "ready" ? "cobalt" : "coral"}>
          {serviceLabel}
        </Badge>
      </div>

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <LanguageSelect
            id={compact ? "hero-source-language" : "source-language"}
            label="From"
            value={source}
            onChange={handleSourceChange}
            allowAutoDetect
            exclude={target}
          />
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap source and target languages"
            title="Swap languages"
            className="group mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-navy-200 bg-ivory-100 text-navy-900 transition-[background-color,border-color,color] duration-200 hover:border-cobalt-500 hover:bg-cobalt-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 sm:mt-[1.9rem]"
          >
            <ArrowLeftRight
              className="h-4 w-4 transition-transform duration-500 ease-smooth"
              style={{ transform: `rotate(${swapTurns * 180}deg)` }}
              aria-hidden="true"
            />
          </button>
          <LanguageSelect
            id={compact ? "hero-target-language" : "target-language"}
            label="To"
            value={target}
            onChange={handleTargetChange}
            exclude={source === "auto" ? undefined : source}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="tech-label text-muted/75">TRY AN EXPRESSION</span>
          {EXAMPLE_EXPRESSIONS.map((example) => (
            <button
              key={example.text}
              type="button"
              onClick={() => handleExample(example)}
              className="rounded border border-navy-200 bg-ivory-50 px-2.5 py-1.5 text-xs font-medium text-navy-800 transition-colors hover:border-cobalt-400 hover:text-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
            >
              {example.label}
            </button>
          ))}
        </div>

        {source === "auto" ? (
          <p className="mt-3 text-xs text-muted">
            {serviceStatus === "ready"
              ? "Auto-detect runs on the server translation API; the detected language is shown with the result."
              : "Auto-detect is a draft preference. Language detection requires an external translation API; it is not performed in this browser build."}
          </p>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={compact ? "hero-source-text" : "source-text"}
                className="tech-label text-muted"
              >
                Source text
              </label>
              <span className="font-mono text-[10px] uppercase tracking-wider text-cobalt-700">
                {draftHydrated ? "Draft saved locally" : "Reading storage"}
              </span>
            </div>
            <textarea
              id={compact ? "hero-source-text" : "source-text"}
              value={text}
              onChange={(event) => {
                setText(event.target.value.slice(0, MAX_TRANSLATION_CHARS));
                invalidateResult();
              }}
              placeholder={
                source === "auto"
                  ? "Type or paste text in any supported language…"
                  : `Type or paste ${LANGUAGE_MAP[source].name} text…`
              }
              rows={compact ? 6 : 8}
              maxLength={MAX_TRANSLATION_CHARS}
              className={`w-full resize-y rounded-md border border-navy-200 border-t-2 border-t-navy-900 bg-ivory-50 p-4 font-body text-base leading-relaxed text-navy-900 placeholder:text-muted/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 ${
                compact ? "min-h-[11rem]" : "min-h-[14rem]"
              }`}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-muted">
              <span className="font-mono text-[11px]">
                {text.length} / {MAX_TRANSLATION_CHARS} characters
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={!text && !feedbackOpen}
                className="!px-2 !py-1 text-xs"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-baseline justify-between gap-2">
              <span className="tech-label text-muted">Translation</span>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  serviceStatus === "ready" ? "text-cobalt-700" : "text-coral-600"
                }`}
              >
                {serviceStatus === "ready"
                  ? "Server API connected"
                  : serviceStatus === "checking"
                    ? "Checking service"
                    : "API not connected"}
              </span>
            </div>
            <div
              aria-live="polite"
              className={`flex flex-1 flex-col rounded-md border p-5 ${
                result
                  ? "border-navy-200 border-t-2 border-t-cobalt-500 bg-ivory-50"
                  : "border-dashed border-navy-200 bg-ivory-50/70 items-center justify-center gap-3 text-center"
              } ${compact ? "min-h-[11rem]" : "min-h-[14rem]"}`}
            >
              {isTranslating ? (
                <>
                  <Loader2
                    className="h-6 w-6 animate-spin text-cobalt-500 motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-navy-900">
                    Translating…
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-muted">
                    Sending your draft to the server translation API.
                  </p>
                </>
              ) : result ? (
                <div className="flex w-full flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    <span className="text-cobalt-700">
                      {LANGUAGE_MAP[result.source].code} →{" "}
                      {LANGUAGE_MAP[result.target].code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{result.confidence} confidence</span>
                    {result.detected ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Detected {LANGUAGE_MAP[result.source].name}</span>
                      </>
                    ) : null}
                  </div>
                  <p className="whitespace-pre-wrap font-body text-lg leading-relaxed text-navy-900">
                    {result.translation}
                  </p>
                  <MeaningBreakdown result={result} className="mt-2" />
                </div>
              ) : serviceStatus === "ready" ? (
                <>
                  <Sparkles
                    className="h-6 w-6 text-cobalt-400"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-navy-900">
                    Ready to translate
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-muted">
                    Enter source text and select Translate. Your draft stays in
                    this browser; translation runs server-side.
                  </p>
                </>
              ) : (
                <>
                  <Sparkles
                    className="h-6 w-6 text-cobalt-400"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-navy-900">
                    Translation requires an external API
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-muted">
                    Configure the server translation key to enable live AI
                    translation. No placeholder output is shown.
                  </p>
                </>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={!text.trim()}
                title="Copy your source text"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-cobalt-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy source"}
              </Button>
              {result ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyTranslation}
                  title="Copy the translation"
                >
                  {copiedTranslation ? (
                    <Check
                      className="h-3.5 w-3.5 text-cobalt-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copiedTranslation ? "Copied" : "Copy translation"}
                </Button>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFeedbackOpen((open) => !open);
                  setFeedbackSaved(false);
                }}
                disabled={!text.trim()}
                title="Save a private note about this text in this browser"
              >
                <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                Save note
              </Button>
            </div>
          </div>
        </div>

        {feedbackOpen && text.trim() ? (
          <form
            onSubmit={handleFeedbackSubmit}
            className="mt-5 space-y-3 rounded-md border border-navy-100 bg-ivory-50 p-4"
          >
            <fieldset>
              <legend className="text-xs font-semibold text-navy-900">
                How confident are you in this source text?
              </legend>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-pressed={rating === value}
                    aria-label={`${value} out of 5`}
                    className={`h-8 w-8 rounded border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 ${
                      rating === value
                        ? "border-cobalt-500 bg-cobalt-500 text-white"
                        : "border-navy-200 text-navy-900 hover:bg-cobalt-50"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label
                htmlFor={compact ? "hero-feedback-text" : "feedback-text"}
                className="text-xs font-medium text-muted"
              >
                Private note (optional)
              </label>
              <textarea
                id={compact ? "hero-feedback-text" : "feedback-text"}
                value={feedbackText}
                onChange={(event) => setFeedbackText(event.target.value)}
                rows={2}
                maxLength={1000}
                className="mt-1 w-full rounded border border-navy-200 bg-surface p-2.5 text-xs text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" size="sm">
                Save note locally
              </Button>
              {feedbackSaved ? (
                <span className="text-xs font-medium text-cobalt-700" role="status">
                  Saved in this browser.
                </span>
              ) : null}
            </div>
            <p className="text-[11px] text-muted">
              Stored only in this browser&apos;s local storage. Nothing is
              uploaded, and no translation is invented.
            </p>
          </form>
        ) : null}

        {notice ? (
          <Alert tone={notice.tone} title={notice.title} className="mt-5">
            {notice.body}
          </Alert>
        ) : null}

        {translationError ? (
          <Alert tone="warning" title="Translation failed" className="mt-5">
            {translationError}
          </Alert>
        ) : null}

        <Alert
          tone="info"
          title={
            serviceStatus === "ready"
              ? "Live interpretation, no invented answers"
              : "External translation API required"
          }
          className="mt-5"
        >
          {serviceStatus === "ready"
            ? "Text translation, auto-detect and the meaning breakdown run through the server. Your draft and private notes stay in this browser; speech playback is not available yet."
            : "Configure GEMINI_API_KEY on the server to enable live translation and language detection. Your draft and notes stay in local storage; no placeholder translations are displayed."}
        </Alert>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy-100 pt-5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted">
            <input
              type="checkbox"
              checked={includeContext}
              onChange={(event) => {
                setIncludeContext(event.target.checked);
                invalidateResult();
              }}
              className="h-4 w-4 rounded border-navy-300 accent-cobalt-500"
            />
            Include meaning &amp; context breakdown
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`tech-label ${
                serviceStatus === "ready" ? "text-cobalt-700" : "text-coral-600"
              }`}
            >
              {serviceStatus === "ready" ? "API CONNECTED" : "API NOT CONNECTED"}
            </span>
            <Button
              variant="primary"
              size="lg"
              onClick={handleTranslate}
              disabled={
                serviceStatus !== "ready" || !text.trim() || isTranslating
              }
              title={
                serviceStatus === "ready"
                  ? "Translate with the server API"
                  : "Configure GEMINI_API_KEY on the server to enable live translation"
              }
            >
              {isTranslating ? (
                <Loader2
                  className="h-4 w-4 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              {isTranslating ? "Translating…" : "Translate"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
