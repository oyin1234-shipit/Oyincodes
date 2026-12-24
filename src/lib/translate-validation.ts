import {
  LANGUAGE_CODES,
  MAX_TRANSLATION_CHARS,
  type LanguageCode,
  type SourceLanguageValue,
} from "@/lib/schemas";

export interface TranslateRequest {
  source: SourceLanguageValue;
  target: LanguageCode;
  text: string;
  includeContext: boolean;
}

export interface TranslateResult {
  source: LanguageCode;
  detected: boolean;
  target: LanguageCode;
  translation: string;
  contextNotes: string | null;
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

  return {
    ok: true,
    value: {
      source,
      target,
      text: text.trim(),
      includeContext: includeContext === true,
    },
  };
}
