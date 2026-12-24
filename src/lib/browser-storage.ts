import {
  LANGUAGE_CODES,
  MAX_FEEDBACK_CHARS,
  MAX_TRANSLATION_CHARS,
  type LanguageCode,
  type LocalNote,
  type SourceLanguageValue,
} from "@/lib/schemas";

const DRAFT_KEY = "verbball.translator_draft.v1";
const NOTES_KEY = "verbball.local_notes.v1";

export interface TranslatorDraft {
  source: SourceLanguageValue;
  target: LanguageCode;
  text: string;
  includeContext: boolean;
}

export const DEFAULT_DRAFT: TranslatorDraft = {
  source: "yo",
  target: "en",
  text: "",
  includeContext: false,
};

function isLanguageCode(value: unknown): value is LanguageCode {
  return (
    typeof value === "string" &&
    (LANGUAGE_CODES as readonly string[]).includes(value)
  );
}

function isSourceLanguage(value: unknown): value is SourceLanguageValue {
  return value === "auto" || isLanguageCode(value);
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readJson(key: string): unknown {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or full storage: keep the UI usable in memory.
  }
}

function removeKey(key: string): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage access errors.
  }
}

export function readDraft(): TranslatorDraft | null {
  const data = readJson(DRAFT_KEY);
  if (typeof data !== "object" || data === null) return null;
  const value = data as Record<string, unknown>;
  if (!isSourceLanguage(value.source) || !isLanguageCode(value.target)) {
    return null;
  }
  return {
    source: value.source,
    target: value.target,
    text:
      typeof value.text === "string"
        ? value.text.slice(0, MAX_TRANSLATION_CHARS)
        : "",
    includeContext: value.includeContext === true,
  };
}

export function writeDraft(draft: TranslatorDraft): void {
  writeJson(DRAFT_KEY, {
    source: draft.source,
    target: draft.target,
    text: draft.text.slice(0, MAX_TRANSLATION_CHARS),
    includeContext: draft.includeContext,
  });
}

export function clearDraft(): void {
  removeKey(DRAFT_KEY);
}

function isLocalNote(value: unknown): value is LocalNote {
  if (typeof value !== "object" || value === null) return false;
  const note = value as Record<string, unknown>;
  return (
    typeof note.id === "string" &&
    isSourceLanguage(note.sourceLanguage) &&
    isLanguageCode(note.targetLanguage) &&
    typeof note.sourceText === "string" &&
    typeof note.comment === "string" &&
    typeof note.rating === "number" &&
    typeof note.saved === "boolean" &&
    typeof note.createdAt === "string"
  );
}

export function readNotes(): LocalNote[] {
  const data = readJson(NOTES_KEY);
  if (!Array.isArray(data)) return [];
  return data.filter(isLocalNote);
}

export function writeNotes(notes: LocalNote[]): void {
  writeJson(NOTES_KEY, notes);
}

export function addNote(
  input: Omit<LocalNote, "id" | "createdAt" | "saved">,
): LocalNote[] {
  const note: LocalNote = {
    id:
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    sourceLanguage: input.sourceLanguage,
    targetLanguage: input.targetLanguage,
    sourceText: input.sourceText.slice(0, MAX_TRANSLATION_CHARS),
    comment: input.comment.slice(0, MAX_FEEDBACK_CHARS),
    rating: input.rating,
    saved: false,
    createdAt: new Date().toISOString(),
  };
  const notes = [note, ...readNotes()];
  writeNotes(notes);
  return notes;
}

export function updateNote(
  id: string,
  patch: Partial<Pick<LocalNote, "saved" | "comment">>,
): LocalNote[] {
  const notes = readNotes().map((note) =>
    note.id === id
      ? {
          ...note,
          ...(patch.saved !== undefined ? { saved: patch.saved } : {}),
          ...(patch.comment !== undefined
            ? { comment: patch.comment.slice(0, MAX_FEEDBACK_CHARS) }
            : {}),
        }
      : note,
  );
  writeNotes(notes);
  return notes;
}

export function deleteNote(id: string): LocalNote[] {
  const notes = readNotes().filter((note) => note.id !== id);
  writeNotes(notes);
  return notes;
}

export function clearNotes(): void {
  removeKey(NOTES_KEY);
}
