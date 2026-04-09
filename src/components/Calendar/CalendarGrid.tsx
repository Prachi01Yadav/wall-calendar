"use client";
import { DateRange } from "@/types";
import { DAY_NAMES } from "@/lib/constants";
import { formatDateKey } from "@/lib/dateUtils";
import DayCell from "./DayCell";
import { Note } from "@/types";

interface Props {
  days: Date[];
  startOffset: number;
  range: DateRange;
  accent: string;
  accentLight: string;
  notes: Note[];
  onSelectDate: (date: Date) => void;
  isStart: (d: Date) => boolean;
  isEnd: (d: Date) => boolean;
  isBetween: (d: Date) => boolean;
}

export default function CalendarGrid({
  days, startOffset, accent, accentLight, notes,
  onSelectDate, isStart, isEnd, isBetween,
}: Props) {
  return (
    <div>
      {/* Day name headers */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        marginBottom: 6,
      }}>
        {DAY_NAMES.map(d => (
          <div key={d} style={{
            textAlign: "center",
            fontSize: 11,
            fontWeight: 600,
            color: "#aaa",
            padding: "4px 0",
            letterSpacing: "0.05em",
          }}>
            {d}
          </div>
        ))}
      </div>

      {/* Day cells grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 2,
      }}>
        {/* Empty offset cells */}
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day cells */}
        {days.map(date => {
          const key     = formatDateKey(date);
          const hasNote = notes.some(n => n.dateKey === key);
          return (
            <DayCell
              key={key}
              date={date}
              isStart={isStart(date)}
              isEnd={isEnd(date)}
              isBetween={isBetween(date)}
              accent={accent}
              accentLight={accentLight}
              onClick={onSelectDate}
              hasNote={hasNote}
            />
          );
        })}
      </div>
    </div>
  );
}