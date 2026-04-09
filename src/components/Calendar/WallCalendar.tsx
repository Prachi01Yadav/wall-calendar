"use client";
import { useCalendar }   from "@/hooks/useCalendar";
import { useDateRange }  from "@/hooks/useDateRange";
import { useNotes }      from "@/hooks/useNotes";
import { monthThemes }   from "@/lib/monthThemes";
import CalendarHeader    from "./CalendarHeader";
import CalendarGrid      from "./CalendarGrid";
import HeroImage         from "./HeroImage";
import NotesPanel        from "@/components/Notes/NotesPanel";
import ThemeToggle       from "@/components/UI/ThemeToggle";
import PageFlip          from "@/components/UI/PageFlip";

export default function WallCalendar() {
  const cal   = useCalendar();
  const dr    = useDateRange();
  const n     = useNotes();
  const theme = monthThemes[cal.month];

  // Update CSS accent variable on every render
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty("--accent",       theme.accent);
    document.documentElement.style.setProperty("--accent-light", theme.accentLight);
    document.documentElement.style.setProperty("--accent-text",  theme.accentText);
  }

  const monthKey = `${cal.year}-${cal.month}`;

  return (
    <div style={{
      maxWidth: 1100,
      margin: "0 auto",
      padding: "24px 16px",
      fontFamily: "var(--font-dm-sans)",
    }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <ThemeToggle />
      </div>

      {/* Main card */}
      <div style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        borderRadius: 24,
        boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "1fr",
      }}
      className="calendar-card"
      >
        {/* Desktop: side by side */}
        <style>{`
          @media (min-width: 1024px) {
            .calendar-card { grid-template-columns: 380px 1fr 280px !important; }
            .hero-panel { min-height: 560px !important; }
          }
          @media (min-width: 640px) and (max-width: 1023px) {
            .calendar-card { grid-template-columns: 1fr 1fr !important; }
          }
          .dark .calendar-card { background: rgba(30,30,30,0.9) !important; }
        `}</style>

        {/* Hero panel */}
        <div className="hero-panel" style={{ minHeight: 220, padding: 16 }}>
          <PageFlip monthKey={monthKey}>
            <HeroImage month={cal.month} year={cal.year} theme={theme} />
          </PageFlip>
        </div>

        {/* Calendar panel */}
        <div style={{ padding: "24px 20px", borderLeft: "1px solid rgba(0,0,0,0.06)" }}>
          <CalendarHeader
            month={cal.month}
            year={cal.year}
            accent={theme.accent}
            onPrev={cal.prevMonth}
            onNext={cal.nextMonth}
            onToday={cal.goToToday}
          />
          <PageFlip monthKey={monthKey}>
            <CalendarGrid
              days={cal.days}
              startOffset={cal.startOffset}
              range={dr.range}
              accent={theme.accent}
              accentLight={theme.accentLight}
              notes={n.notes}
              onSelectDate={dr.selectDate}
              isStart={dr.isStart}
              isEnd={dr.isEnd}
              isBetween={dr.isBetween}
            />
          </PageFlip>

          {/* Range label */}
          {dr.range.start && (
            <p style={{
              marginTop: 16, fontSize: 12,
              color: theme.accent, fontWeight: 500,
              textAlign: "center",
            }}>
              {dr.getRangeLabel()}
            </p>
          )}
        </div>

        {/* Notes panel */}
        <div style={{
          padding: "24px 20px",
          borderLeft: "1px solid rgba(0,0,0,0.06)",
          minHeight: 300,
        }}>
          <NotesPanel
            range={dr.range}
            notes={n.notes}
            accent={theme.accent}
            onAddNote={n.addNote}
            onDeleteNote={n.deleteNote}
          />
        </div>
      </div>
    </div>
  );
}