"use client";
import { X } from "lucide-react";
import { Note } from "@/types";

interface Props {
  note: Note;
  onDelete: (id: string) => void;
}

export default function NoteTag({ note, onDelete }: Props) {
  return (
    <div style={{
      background: note.color,
      borderRadius: 8,
      padding: "8px 10px",
      fontSize: 12,
      color: "#333",
      display: "flex",
      alignItems: "flex-start",
      gap: 8,
      transform: `rotate(${note.rotation}deg)`,
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      transition: "transform 0.2s",
    }}>
      <span style={{ flex: 1, lineHeight: 1.5 }}>{note.text}</span>
      <button
        onClick={() => onDelete(note.id)}
        style={{
          background: "none", border: "none",
          cursor: "pointer", padding: 0,
          color: "#888", flexShrink: 0,
          marginTop: 1,
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}