import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  addNote,
  clearDraft,
  clearNotes,
  DEFAULT_DRAFT,
  deleteNote,
  readDraft,
  readNotes,
  updateNote,
  writeDraft,
} from "@/lib/browser-storage";

class MemoryStorage implements Storage {
  private data = new Map<string, string>();

  get length() {
    return this.data.size;
  }
  clear() {
    this.data.clear();
  }
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  key(index: number) {
    return [...this.data.keys()][index] ?? null;
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, "window", {
    value: { localStorage: new MemoryStorage() },
    configurable: true,
    writable: true,
  });
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, "window");
});

describe("browser-only local persistence", () => {
  it("returns defaults when no draft is stored", () => {
    assert.equal(readDraft(), null);
    assert.deepEqual(readNotes(), []);
    assert.equal(DEFAULT_DRAFT.source, "yo");
    assert.equal(DEFAULT_DRAFT.target, "en");
  });

  it("saves, validates and clears a translator draft", () => {
    writeDraft({ source: "auto", target: "pcm", text: "Bawo ni", includeContext: true });
    assert.deepEqual(readDraft(), {
      source: "auto",
      target: "pcm",
      text: "Bawo ni",
      includeContext: true,
    });

    writeDraft({ source: "xx" as "yo", target: "en", text: "a".repeat(5000), includeContext: false });
    assert.equal(readDraft(), null);

    writeDraft({ source: "ig", target: "en", text: "Nnọọ", includeContext: false });
    assert.equal(readDraft()?.text, "Nnọọ");
    clearDraft();
    assert.equal(readDraft(), null);
  });

  it("adds, updates, deletes and clears local notes without any translation", () => {
    const first = addNote({
      sourceLanguage: "yo",
      targetLanguage: "en",
      sourceText: "Ẹ kú àárọ̀",
      comment: "Morning greeting",
      rating: 4,
    });
    assert.equal(first.length, 1);
    assert.equal(first[0].saved, false);
    assert.equal(first[0].comment, "Morning greeting");

    const saved = updateNote(first[0].id, { saved: true });
    assert.equal(saved[0].saved, true);

    const edited = updateNote(first[0].id, { comment: "Greeting" });
    assert.equal(edited[0].comment, "Greeting");

    const removed = deleteNote(first[0].id);
    assert.equal(removed.length, 0);
    assert.deepEqual(readNotes(), []);

    addNote({
      sourceLanguage: "auto",
      targetLanguage: "en",
      sourceText: "text",
      comment: "",
      rating: 5,
    });
    clearNotes();
    assert.deepEqual(readNotes(), []);
  });

  it("ignores corrupted local storage payloads", () => {
    window.localStorage.setItem("verbball.local_notes.v1", "not json");
    window.localStorage.setItem("verbball.translator_draft.v1", "{}");
    assert.deepEqual(readNotes(), []);
    assert.equal(readDraft(), null);
  });
});
