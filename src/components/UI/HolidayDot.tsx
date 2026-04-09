import { holidays, holidayTypeColors } from "@/lib/holidays";
import { formatDateKey } from "@/lib/dateUtils";

interface Props { date: Date; }

export default function HolidayDot({ date }: Props) {
  const key     = formatDateKey(date);
  const holiday = holidays.find(h => h.date === key);
  if (!holiday) return null;

  return (
    <div
      title={holiday.name}
      style={{
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: holidayTypeColors[holiday.type],
        margin: "2px auto 0",
        flexShrink: 0,
      }}
    />
  );
}