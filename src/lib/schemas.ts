/**
 * Browser-only shared types and constants.
 * No request/response parsing or provider schemas live in the frontend.
 */
export const LANGUAGE_CODES = ["yo", "ig", "ha", "pcm", "en"] as const;

export type LanguageCode = (typeof LANGUAGE_CODES)[number];
export type SourceLanguageValue = LanguageCode | "auto";
export type Confidence = "low" | "medium" | "high";

export const MAX_TRANSLATION_CHARS = 2000;
export const MAX_FEEDBACK_CHARS = 1000;

export interface LocalNote {
  id: string;
  sourceLanguage: SourceLanguageValue;
  targetLanguage: LanguageCode;
  sourceText: string;
  comment: string;
  rating: number;
  saved: boolean;
  createdAt: string;
}
