"use client";
import { useState } from "react";
import { Note } from "@/types";
import { DateRange } from "@/types";
import { formatDateKey } from "@/lib/dateUtils";
import NoteTag from "./NoteTag";
import { PenLine } from "lucide-react";

interface Props {
  range: DateRange;
  notes: Note[];
  accent: string;
  onAddNote: (text: string, dateKey: string, rangeStart?: string, rangeEnd?: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesPanel({ range, notes, accent, onAddNote, onDeleteNote }: Props) {
  const [text, setText] = useState("");

  const rangeStart = range.start ? formatDateKey(range.start) : undefined;
  const rangeEnd   = range.end   ? formatDateKey(range.end)   : undefined;
  const dateKey    = rangeStart ?? formatDateKey(new Date());

  // Filter notes relevant to current selection
  const visibleNotes = range.start
    ? notes.filter(n =>
        n.dateKey    === rangeStart ||
        n.rangeStart === rangeStart
      )
    : notes.slice(0, 8);

  function handleAdd() {
    if (!text.trim()) return;
    onAddNote(text, dateKey, rangeStart, rangeEnd);
    setText("");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <PenLine size={16} color={accent} />
        <h3 style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: 20, fontWeight: 600, margin: 0, color: accent,
        }}>
          Notes
        </h3>
      </div>

      {/* Range label */}
      <p style={{ fontSize: 11, color: "#aaa", margin: 0, lineHeight: 1.5 }}>
        {range.start && range.end
          ? `${rangeStart} → ${rangeEnd}`
          : range.start
          ? `From ${rangeStart} — select an end date`
          : "Select dates to attach a note"}
      </p>

      {/* Input */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a note for this date or range..."
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleAdd(); }}}
          style={{
            width: "100%",
            minHeight: 80,
            border: `1.5px solid ${accent}44`,
            borderRadius: 10,
            padding: "10px 12px",
            fontSize: 13,
            resize: "none",
            fontFamily: "var(--font-dm-sans)",
            background: "transparent",
            outline: "none",
            color: "inherit",
            transition: "border-color 0.2s",
          }}
          onFocus={e => (e.target.style.borderColor = accent)}
          onBlur={e  => (e.target.style.borderColor = `${accent}44`)}
        />
        <button
          onClick={handleAdd}
          disabled={!text.trim()}
          style={{
            background: text.trim() ? accent : "#e0e0e0",
            color: text.trim() ? "#fff" : "#aaa",
            border: "none",
            borderRadius: 8,
            padding: "9px 16px",
            fontSize: 13,
            fontWeight: 500,
            cursor: text.trim() ? "pointer" : "not-allowed",
            transition: "background 0.2s",
            alignSelf: "flex-end",
          }}
        >
          Add Note
        </button>
      </div>

      {/* Notes list */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}>
        {visibleNotes.length === 0 && (
          <p style={{ fontSize: 12, color: "#bbb", textAlign: "center", marginTop: 20 }}>
            No notes yet. Select a date and write one!
          </p>
        )}
        {visibleNotes.map(note => (
          <NoteTag key={note.id} note={note} onDelete={onDeleteNote} />
        ))}
      </div>
    </div>
  );
}