export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  text: string;
  dateKey: string;
  rangeStart?: string;
  rangeEnd?: string;
  createdAt: number;
  color: string;
  rotation: number;
}

export interface MonthTheme {
  accent: string;
  accentLight: string;
  accentText: string;
  season: string;
  seasonEmoji: string;
  heroAlt: string;
}

export interface Holiday {
  date: string;
  name: string;
  type: "national" | "festival" | "regional";
}