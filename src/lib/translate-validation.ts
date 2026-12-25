import {
  LANGUAGE_CODES,
  MAX_TRANSLATION_CHARS,
  type LanguageCode,
  type SourceLanguageValue,
} from "@/lib/schemas";

export const MAX_SITUATION_CHARS = 200;

export interface TranslateRequest {
  source: SourceLanguageValue;
  target: LanguageCode;
  text: string;
  includeContext: boolean;
  /** Optional user-supplied situation that may change how an expression is read. */
  situation?: string;
}

export interface MeaningBreakdown {
  literal: string | null;
  natural: string | null;
  tone: string | null;
  culturalContext: string | null;
  alternative: string | null;
}

export interface TranslateResult {
  source: LanguageCode;
  detected: boolean;
  target: LanguageCode;
  translation: string;
  contextNotes: string | null;
  breakdown: MeaningBreakdown | null;
  confidence: "low" | "medium" | "high";
}

export type TranslateValidation =
  | { ok: true; value: TranslateRequest }
  | { ok: false; error: string };

function isLanguageCode(value: unknown): value is LanguageCode {
  return (
    typeof value === "string" &&
    (LANGUAGE_CODES as readonly string[]).includes(value)
  );
}

/** Shared validation used by the server route and unit tests. */
export function parseTranslateRequest(input: unknown): TranslateValidation {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Send a JSON object with source, target and text." };
  }
  const body = input as Record<string, unknown>;
  const source = body.source;
  const target = body.target;
  const text = body.text;
  const includeContext = body.includeContext;
  const situation = body.situation;

  if (source !== "auto" && !isLanguageCode(source)) {
    return { ok: false, error: "Choose a valid source language or Auto-detect." };
  }
  if (!isLanguageCode(target)) {
    return { ok: false, error: "Choose a valid target language." };
  }
  if (source !== "auto" && source === target) {
    return { ok: false, error: "Source and target languages must differ." };
  }
  if (typeof text !== "string" || !text.trim()) {
    return { ok: false, error: "Enter source text to translate." };
  }
  if (text.trim().length > MAX_TRANSLATION_CHARS) {
    return {
      ok: false,
      error: `Source text must be ${MAX_TRANSLATION_CHARS} characters or fewer.`,
    };
  }
  if (includeContext !== undefined && typeof includeContext !== "boolean") {
    return { ok: false, error: "includeContext must be a boolean." };
  }
  if (
    situation !== undefined &&
    situation !== null &&
    (typeof situation !== "string" || situation.trim().length > MAX_SITUATION_CHARS)
  ) {
    return {
      ok: false,
      error: `Situation must be ${MAX_SITUATION_CHARS} characters or fewer.`,
    };
  }

  const cleanSituation =
    typeof situation === "string" && situation.trim() ? situation.trim() : undefined;

  return {
    ok: true,
    value: {
      source,
      target,
      text: text.trim(),
      includeContext: includeContext === true,
      ...(cleanSituation ? { situation: cleanSituation } : {}),
    },
  };
}
