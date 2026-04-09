import { useState } from "react";
import { getDaysInMonth, getStartOffset, goNextMonth, goPrevMonth } from "@/lib/dateUtils";

export function useCalendar() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear]   = useState(today.getFullYear());

  const days       = getDaysInMonth(year, month);
  const startOffset = getStartOffset(year, month);

  function nextMonth() {
    const d = goNextMonth(year, month);
    setMonth(d.getMonth());
    setYear(d.getFullYear());
  }

  function prevMonth() {
    const d = goPrevMonth(year, month);
    setMonth(d.getMonth());
    setYear(d.getFullYear());
  }

  function goToToday() {
    setMonth(today.getMonth());
    setYear(today.getFullYear());
  }

  return { month, year, days, startOffset, nextMonth, prevMonth, goToToday, today };
}