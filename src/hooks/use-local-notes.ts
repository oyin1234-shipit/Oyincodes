"use client";

import { useCallback, useEffect, useState } from "react";
import {
  addNote,
  clearNotes,
  deleteNote,
  readNotes,
  updateNote,
  writeNotes,
} from "@/lib/browser-storage";
import type { LocalNote } from "@/lib/schemas";

const NOTES_EVENT = "verbball:local-notes-changed";

export function useLocalNotes() {
  const [notes, setNotes] = useState<LocalNote[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(() => {
    setNotes(readNotes());
    setHydrated(true);
  }, []);

  useEffect(() => {
    refresh();
    const onLocalChange = () => refresh();
    const onStorageChange = (event: StorageEvent) => {
      if (event.key === null || event.key.includes("local_notes")) refresh();
    };
    window.addEventListener(NOTES_EVENT, onLocalChange);
    window.addEventListener("storage", onStorageChange);
    return () => {
      window.removeEventListener(NOTES_EVENT, onLocalChange);
      window.removeEventListener("storage", onStorageChange);
    };
  }, [refresh]);

  const commit = useCallback((next: LocalNote[]) => {
    writeNotes(next);
    setNotes(next);
    setHydrated(true);
    window.dispatchEvent(new Event(NOTES_EVENT));
  }, []);

  const add = useCallback(
    (input: Omit<LocalNote, "id" | "createdAt" | "saved">) => {
      commit(addNote(input));
    },
    [commit],
  );

  const toggleSaved = useCallback(
    (id: string, saved: boolean) => {
      commit(updateNote(id, { saved }));
    },
    [commit],
  );

  const remove = useCallback(
    (id: string) => {
      commit(deleteNote(id));
    },
    [commit],
  );

  const clear = useCallback(() => {
    clearNotes();
    commit([]);
  }, [commit]);

  return { notes, hydrated, add, toggleSaved, remove, clear };
}
