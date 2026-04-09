import { Holiday } from "@/types";

export const holidays: Holiday[] = [
  { date: "2025-01-26", name: "Republic Day",         type: "national" },
  { date: "2025-03-17", name: "Holi",                 type: "festival" },
  { date: "2025-04-14", name: "Ambedkar Jayanti",     type: "national" },
  { date: "2025-04-18", name: "Good Friday",          type: "national" },
  { date: "2025-05-01", name: "Labour Day",           type: "national" },
  { date: "2025-08-15", name: "Independence Day",     type: "national" },
  { date: "2025-10-02", name: "Gandhi Jayanti",       type: "national" },
  { date: "2025-10-20", name: "Diwali",               type: "festival" },
  { date: "2025-11-05", name: "Guru Nanak Jayanti",   type: "festival" },
  { date: "2025-12-25", name: "Christmas",            type: "national" },
  { date: "2026-01-26", name: "Republic Day",         type: "national" },
  { date: "2026-03-06", name: "Holi",                 type: "festival" },
  { date: "2026-08-15", name: "Independence Day",     type: "national" },
  { date: "2026-10-02", name: "Gandhi Jayanti",       type: "national" },
  { date: "2026-10-09", name: "Diwali",               type: "festival" },
  { date: "2026-12-25", name: "Christmas",            type: "national" },
];

export const holidayTypeColors = {
  national: "#3A7EC5",
  festival: "#E0921A",
  regional: "#4CAF50",
};