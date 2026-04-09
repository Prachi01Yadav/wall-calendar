import { useState, useEffect } from "react";
import { Note } from "@/types";
import { NOTE_COLORS, STORAGE_KEY_NOTES } from "@/lib/constants";
import { formatDateKey } from "@/lib/dateUtils";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_NOTES);
      if (saved) setNotes(JSON.parse(saved));
    } catch {}
  }, []);

  // Save to localStorage whenever notes change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  function addNote(
    text: string,
    dateKey: string,
    rangeStart?: string,
    rangeEnd?: string
  ) {
    if (!text.trim()) return;
    const newNote: Note = {
      id:         crypto.randomUUID(),
      text:       text.trim(),
      dateKey,
      rangeStart,
      rangeEnd,
      createdAt:  Date.now(),
      color:      NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      rotation:   Math.random() * 6 - 3, // -3deg to +3deg
    };
    setNotes(prev => [newNote, ...prev]);
  }

  function deleteNote(id: string) {
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  function getNotesByDate(date: Date): Note[] {
    const key = formatDateKey(date);
    return notes.filter(n => n.dateKey === key);
  }

  function getNotesByRange(start: Date, end: Date): Note[] {
    const s = formatDateKey(start);
    const e = formatDateKey(end);
    return notes.filter(n => n.rangeStart === s && n.rangeEnd === e);
  }

  function getAllNotes(): Note[] {
    return notes;
  }

  return { notes, addNote, deleteNote, getNotesByDate, getNotesByRange, getAllNotes };
}