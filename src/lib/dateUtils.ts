import {
  startOfMonth, endOfMonth, eachDayOfInterval,
  getDay, format, isSameDay, isWithinInterval,
  addMonths, subMonths, isToday, parseISO,
} from "date-fns";

export const getDaysInMonth = (year: number, month: number): Date[] => {
  const start = startOfMonth(new Date(year, month));
  const end   = endOfMonth(new Date(year, month));
  return eachDayOfInterval({ start, end });
};

export const getStartOffset = (year: number, month: number): number =>
  getDay(startOfMonth(new Date(year, month)));

export const formatDateKey = (date: Date): string =>
  format(date, "yyyy-MM-dd");

export const isSame = (a: Date, b: Date): boolean =>
  isSameDay(a, b);

export const isInRange = (date: Date, s: Date, e: Date): boolean =>
  isWithinInterval(date, { start: s, end: e });

export const isDateToday = (date: Date): boolean =>
  isToday(date);

export const goNextMonth = (year: number, month: number): Date =>
  addMonths(new Date(year, month), 1);

export const goPrevMonth = (year: number, month: number): Date =>
  subMonths(new Date(year, month), 1);

export const parseKey = (key: string): Date =>
  parseISO(key);