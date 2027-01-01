# Until

A minimalist countdown app for the dates that matter. Add an event, see how many days remain, and watch the progress bar fill as the day approaches.

![Until — layout preview](design/layout.png)

## Features

- **Add events** with a name and target date via a simple modal.
- **Live countdowns** for events within 2 days (`1 day · 07h 52m 15s`), updating every second.
- **Relative days** for everything else — `18 days`, `Today!`, or `9 days ago` once passed.
- **Progress bars** showing how much of the wait has elapsed since the event was created.
- **Passed events** are muted and tagged with a `Passed` badge.
- **Persistent storage** in `localStorage` — no account, no backend.
- **Responsive grid** (1 / 2 / 3 columns) built with Tailwind CSS v4.

## Design

The interface uses a warm off-white canvas (`#f6f4ef`), white cards, a deep olive progress accent (`#4A5D4E`), and the [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) typeface. See [`design/layout.png`](design/layout.png) for the full layout reference.

## Tech Stack

| Layer   | Choice                              |
| ------- | ----------------------------------- |
| UI      | React 19                            |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Build   | Vite 8                              |
| Lint    | ESLint 10 + React Hooks / Refresh   |

## Getting Started

Requires Node.js (with npm).

```bash
npm install
npm run dev
```

Then open the URL printed by Vite (usually `http://localhost:5173`).

### Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start the dev server     |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview the build        |
| `npm run lint`    | Lint with ESLint         |

## Project Structure

```
src/
├── App.jsx            # State, localStorage persistence, add-event modal
├── Main.jsx           # Header, event grid, card rendering
├── Countdown.jsx      # Per-second live countdown for imminent events
├── utils/date.js      # Date formatting, days-left, progress & countdown math
├── svgs/Trash.jsx     # Delete icon
├── index.css          # Tailwind import, fonts, theme base
└── main.jsx           # React entry point
design/layout.png      # Visual design reference
public/favicon.svg     # App favicon
```

## How It Works

- Events are stored in `localStorage` under the key `until` as an array of `{ id, title, targetDate, createdAt }`.
- `targetDate` and `createdAt` are stored as `YYYY-MM-DD` keys (local time), avoiding timezone drift.
- Progress is `elapsed / (target - created)`, clamped to `0–100%`. Past events display 100%.
- Countdowns tick in `Countdown.jsx` using a one-second `setInterval`, cleaned up on unmount.

## Adding an Event

Click **+ Add Event**, enter a name and date, then **Add Event**. Remove any event with the trash icon on its card.
