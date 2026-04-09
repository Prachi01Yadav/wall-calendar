# Wall Calendar — Interactive React Component

## Folder Structure
```
wall-calendar/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts
│   │   ├── page.tsx            # Main page (renders calendar)
│   │   └── globals.css         # Global styles + CSS variables
│   ├── components/
│   │   ├── Calendar/
│   │   │   ├── CalendarGrid.tsx      # The date grid
│   │   │   ├── CalendarHeader.tsx    # Month/year + nav arrows
│   │   │   ├── DayCell.tsx           # Individual day tile
│   │   │   └── HeroImage.tsx         # Top/side hero image panel
│   │   ├── Notes/
│   │   │   ├── NotesPanel.tsx        # Notes textarea + list
│   │   │   └── NoteTag.tsx           # Individual note chip
│   │   ├── UI/
│   │   │   ├── ThemeToggle.tsx       # Light/dark switch
│   │   │   └── PageFlip.tsx          # Month-flip animation wrapper
│   │   └── WallCalendar.tsx          # Root component (assembles all)
│   ├── hooks/
│   │   ├── useCalendar.ts            # Month navigation, date state
│   │   ├── useDateRange.ts           # Start/end selection logic
│   │   └── useNotes.ts               # Notes CRUD + localStorage
│   ├── lib/
│   │   ├── dateUtils.ts              # Helper functions (date-fns wrappers)
│   │   └── constants.ts              # Month images, holiday data
│   └── types/
│       └── index.ts                  # TypeScript interfaces
├── public/
│   └── images/
│       └── months/                   # Jan.jpg, Feb.jpg ... (hero images)
├── README.md
└── package.json
```


## Features
- Wall calendar aesthetic with monthly hero images
- Day range selector with visual start/end/in-between states
- Sticky notes per date range, persisted in localStorage
- Page-flip animation between months
- Auto color theme based on month
- Indian public holidays marked
- Fully responsive (desktop side-by-side, mobile stacked)

## Tech Stack
Next.js 14, TypeScript, Tailwind CSS, Framer Motion, date-fns

## Run Locally
npm install
npm run dev
# Open http://localhost:3000

## Live Demo
