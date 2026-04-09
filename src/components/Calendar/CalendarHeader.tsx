"use client";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { MONTH_NAMES } from "@/lib/constants";

interface Props {
  month: number;
  year: number;
  accent: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function CalendarHeader({ month, year, accent, onPrev, onNext, onToday }: Props) {
  const btnStyle = {
    width: 34, height: 34, borderRadius: "50%",
    border: "1px solid rgba(0,0,0,0.1)",
    background: "transparent",
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", transition: "background 0.2s",
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 20,
      gap: 8,
    }}>
      {/* Month + Year */}
      <div>
        <h2 style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1,
          color: accent,
          margin: 0,
        }}>
          {MONTH_NAMES[month]}
        </h2>
        <p style={{ fontSize: 13, color: "#999", margin: "2px 0 0", fontWeight: 400 }}>
          {year}
        </p>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <button style={btnStyle} onClick={onPrev} title="Previous month">
          <ChevronLeft size={16} />
        </button>
        <button
          onClick={onToday}
          title="Go to today"
          style={{
            ...btnStyle,
            borderRadius: 8,
            padding: "0 10px",
            fontSize: 12,
            width: "auto",
            fontWeight: 500,
            color: accent,
            borderColor: accent,
          }}
        >
          Today
        </button>
        <button style={btnStyle} onClick={onNext} title="Next month">
          <ChevronRight size={16} />
        </button>
        <button style={btnStyle} onClick={() => {}} title="Reset">
          <RotateCcw size={14} color="#999" />
        </button>
      </div>
    </div>
  );
}