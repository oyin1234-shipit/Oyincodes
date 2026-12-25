import { LANGUAGE_CODES, type Confidence, type LanguageCode } from "@/lib/schemas";
import type { TranslateRequest, TranslateResult } from "@/lib/translate-validation";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  yo: "Yoruba",
  ig: "Igbo",
  ha: "Hausa",
  pcm: "Nigerian Pidgin",
  en: "English",
};

export class TranslationServiceError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "TranslationServiceError";
  }
}

interface GeminiPayload {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    finishReason?: string;
  }>;
  error?: { message?: string; status?: string };
}

function isLanguageCode(value: unknown): value is LanguageCode {
  return (
    typeof value === "string" &&
    (LANGUAGE_CODES as readonly string[]).includes(value)
  );
}

function isConfidence(value: unknown): value is Confidence {
  return value === "low" || value === "medium" || value === "high";
}

function buildSystemInstruction(): string {
  return [
    "You are a careful translation assistant for verbball, a platform for African languages.",
    "Supported languages: Yoruba (yo), Igbo (ig), Hausa (ha), Nigerian Pidgin (pcm) and English (en).",
    "Preserve meaning, register, idioms, diacritics and punctuation. Avoid flattening culturally specific expressions into word-for-word literal text.",
    "When source language is auto, set detectedSource to the most likely supported language code and lower confidence if ambiguous.",
    "Use confidence='low' whenever the text is ambiguous, unsupported or you cannot translate it reliably; explain the limitation in contextNotes rather than guessing.",
    "When a situation is supplied, treat it as the speaker's framing of the scene, adjust the interpretation to that scene, and never present it as a verified cultural fact.",
    "When a breakdown is requested, fill literal (approximate word-for-word rendering), natural (the idiomatic meaning in the target language), tone (a short description of how it sounds), culturalContext (at most two concise, factual sentences on register or usage) and alternative (a genuinely plausible second reading, otherwise an empty string).",
    "Leave optional breakdown fields as empty strings when they do not apply. Never invent origins, cultural claims, or certainty you do not have.",
    "Return only JSON matching the requested schema.",
  ].join(" ");
}

function buildUserPrompt(
  request: TranslateRequest,
  wantsBreakdown: boolean,
): string {
  const sourceLine =
    request.source === "auto"
      ? "Detect the source language among yo, ig, ha, pcm, en."
      : `Source language: ${LANGUAGE_NAMES[request.source]} (${request.source}).`;
  const lines = [
    sourceLine,
    `Target language: ${LANGUAGE_NAMES[request.target]} (${request.target}).`,
    `Meaning breakdown requested: ${wantsBreakdown ? "yes" : "no"}.`,
  ];
  if (request.situation) {
    lines.push(
      `Situation supplied by the user (context only, not a verified fact): ${request.situation}.`,
    );
  }
  lines.push("", "Source text:", request.text);
  return lines.join("\n");
}

export async function translateWithGemini(
  request: TranslateRequest,
): Promise<TranslateResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new TranslationServiceError(
      "Live translation is not configured on the server.",
      503,
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const url = `${API_BASE}/${encodeURIComponent(model)}:generateContent`;
  const wantsBreakdown = request.includeContext || Boolean(request.situation);

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemInstruction() }] },
        contents: [
          {
            role: "user",
            parts: [{ text: buildUserPrompt(request, wantsBreakdown) }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              detectedSource: { type: "STRING", enum: [...LANGUAGE_CODES] },
              translation: { type: "STRING" },
              contextNotes: { type: "STRING" },
              literal: { type: "STRING" },
              natural: { type: "STRING" },
              tone: { type: "STRING" },
              culturalContext: { type: "STRING" },
              alternative: { type: "STRING" },
              confidence: { type: "STRING", enum: ["low", "medium", "high"] },
            },
            required: ["detectedSource", "translation", "confidence"],
          },
        },
      }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new TranslationServiceError(
      "The translation service could not be reached. Try again shortly.",
      502,
    );
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new TranslationServiceError(
        "The translation service is rate limiting requests. Try again shortly.",
        429,
      );
    }
    if (response.status === 401 || response.status === 403) {
      throw new TranslationServiceError(
        "The server translation key is not valid or lacks access.",
        502,
      );
    }
    throw new TranslationServiceError(
      "The translation service returned an error. Try again shortly.",
      502,
    );
  }

  let payload: GeminiPayload;
  try {
    payload = (await response.json()) as GeminiPayload;
  } catch {
    throw new TranslationServiceError(
      "The translation service returned an unreadable response.",
      502,
    );
  }

  const raw = payload.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
  if (!raw) {
    throw new TranslationServiceError(
      "The translation service returned no translation.",
      502,
    );
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    throw new TranslationServiceError(
      "The translation service returned malformed output.",
      502,
    );
  }

  if (typeof parsed.translation !== "string" || !parsed.translation.trim()) {
    throw new TranslationServiceError(
      "The translation service returned no translation.",
      502,
    );
  }

  const detected = isLanguageCode(parsed.detectedSource)
    ? parsed.detectedSource
    : request.source === "auto"
      ? null
      : request.source;
  if (!detected) {
    throw new TranslationServiceError(
      "Could not determine the source language. Choose one explicitly.",
      502,
    );
  }

  const notes =
    wantsBreakdown &&
    typeof parsed.contextNotes === "string" &&
    parsed.contextNotes.trim()
      ? parsed.contextNotes.trim()
      : null;

  function optionalField(key: string): string | null {
    const value = parsed[key];
    return wantsBreakdown && typeof value === "string" && value.trim()
      ? value.trim()
      : null;
  }

  const breakdown = {
    literal: optionalField("literal"),
    natural: optionalField("natural"),
    tone: optionalField("tone"),
    culturalContext: optionalField("culturalContext"),
    alternative: optionalField("alternative"),
  };
  const hasBreakdown = Object.values(breakdown).some((value) => value !== null);

  return {
    source: request.source === "auto" ? detected : request.source,
    detected: request.source === "auto",
    target: request.target,
    translation: parsed.translation.trim(),
    contextNotes: notes,
    breakdown: hasBreakdown ? breakdown : null,
    confidence: isConfidence(parsed.confidence) ? parsed.confidence : "low",
  };
}
