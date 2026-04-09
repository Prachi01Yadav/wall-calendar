"use client";
import { motion } from "framer-motion";
import { isDateToday, formatDateKey } from "@/lib/dateUtils";
import HolidayDot from "@/components/UI/HolidayDot";
import { holidays } from "@/lib/holidays";

interface Props {
  date: Date;
  isStart: boolean;
  isEnd: boolean;
  isBetween: boolean;
  accent: string;
  accentLight: string;
  onClick: (date: Date) => void;
  hasNote: boolean;
}

export default function DayCell({
  date, isStart, isEnd, isBetween, accent, accentLight, onClick, hasNote,
}: Props) {
  const today    = isDateToday(date);
  const selected = isStart || isEnd;
  const key      = formatDateKey(date);
  const isHoliday = holidays.some(h => h.date === key);

  return (
    <motion.button
      onClick={() => onClick(date)}
      whileHover={
        selected
          ? { scale: 1.08 }                          
          : { backgroundColor: accentLight, scale: 1 } 
      }
      whileTap={{ scale: 0.93 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "1",
        border: "none",
        borderRadius: selected ? "50%" : isBetween ? 0 : 8,
        background: selected
          ? accent
          : isBetween
          ? accentLight
          : "transparent",
        color: selected ? "#fff" : "inherit",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: today ? 700 : 400,
        outline: today && !selected
          ? `2px solid ${accent}`
          : "none",
        outlineOffset: -2,
        transition: "background 0.15s ease, color 0.15s ease",
        padding: 0,
      }}
    >
      <span>{date.getDate()}</span>

      {/* Holiday dot */}
      {isHoliday && (
        <HolidayDot date={date} />
      )}

      {/* Note indicator */}
      {hasNote && !isHoliday && (
        <div style={{
          width: 4, height: 4, borderRadius: "50%",
          background: selected ? "rgba(255,255,255,0.8)" : accent,
          marginTop: 2,
        }} />
      )}

      {/* Range connector strip — left half */}
      {isStart && (
        <div style={{
          position: "absolute", right: 0, top: "20%", bottom: "20%",
          width: "50%", background: accentLight, zIndex: -1,
        }} />
      )}

      {/* Range connector strip — right half */}
      {isEnd && (
        <div style={{
          position: "absolute", left: 0, top: "20%", bottom: "20%",
          width: "50%", background: accentLight, zIndex: -1,
        }} />
      )}
    </motion.button>
  );
}
