import { useState } from "react";
import { DateRange } from "@/types";
import { isSame, isInRange, formatDateKey } from "@/lib/dateUtils";

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });

  function selectDate(date: Date) {
    // No selection yet — set start
    if (!range.start && !range.end) {
      setRange({ start: date, end: null });
      return;
    }

    // Start selected but no end — set end
    if (range.start && !range.end) {
      // If clicked before start, swap
      if (date < range.start) {
        setRange({ start: date, end: range.start });
      } else if (isSame(date, range.start)) {
        // Clicked same day — reset
        setRange({ start: null, end: null });
      } else {
        setRange({ start: range.start, end: date });
      }
      return;
    }

    // Both selected — start fresh
    setRange({ start: date, end: null });
  }

  function clearRange() {
    setRange({ start: null, end: null });
  }

  function isStart(date: Date)   { return range.start ? isSame(date, range.start) : false; }
  function isEnd(date: Date)     { return range.end   ? isSame(date, range.end)   : false; }
  function isBetween(date: Date) {
    if (!range.start || !range.end) return false;
    return isInRange(date, range.start, range.end) && !isStart(date) && !isEnd(date);
  }
  function isSelected(date: Date) { return isStart(date) || isEnd(date); }

  function getRangeLabel(): string {
    if (!range.start) return "Select a start date";
    if (!range.end)   return `From ${formatDateKey(range.start)} — pick end date`;
    return `${formatDateKey(range.start)}  →  ${formatDateKey(range.end)}`;
  }

  return { range, selectDate, clearRange, isStart, isEnd, isBetween, isSelected, getRangeLabel };
}