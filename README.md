# UTS_TimeTable

Interactive light-mode weekly timetable explorer for **UTS Autumn 2027** subjects:

- **42028** Deep Learning and Convolutional Neural Networks (`DL`)
- **42050** SAS Predictive Business Analytics (`SAS`)
- **42174** Artificial Intelligence Studio (`AIS`)
- **49016** Technology and Innovation Management (`TIM`)

All 24 included schedules were verified exhaustively across all 1,100 time-slot combinations (1,430 class-section combinations) with zero on-campus or live-lecture overlaps.

## Run Locally

This is a zero-dependency vanilla HTML, CSS, and JavaScript app:

- Open `index.html` directly in any browser, or
- Serve locally with Python:

```bash
python -m http.server 8765
```

Because `index.html` sits at the repository root, you can also enable **GitHub Pages** (`Settings → Pages → Deploy from branch → main / root`) to host it online.

## AW Preferred Options

1. **`S04` — ★ AW Preferred #1 (Safe, 2 Campus Days: Wed + Thu)**
   - **Wed:** `AIS 01` (6:00–9:00 pm)
   - **Thu:** `TIM 07` (12:00–2:00 pm) → 60m break → `DL 08` (3:00–6:00 pm) → 60m break → `SAS 05` (7:00–8:30 pm)
   - **Why:** Uses only open classes, eliminates 6+ hr marathons, leaves Mon, Tue, Wed (9–5), and Fri free for work.

2. **`C03` — ★ AW Preferred #2 (`S04` Tuesday AIS Variant, 2 Campus Days: Tue + Thu — requires `AIS 02`)**
   - **Tue:** `AIS 02` (6:00–9:00 pm) *(check if unlockable or waitlistable)*
   - **Thu:** `TIM 07` (12:00–2:00 pm) → 60m break → `DL 08` (3:00–6:00 pm) → 60m break → `SAS 05` (7:00–8:30 pm)
   - **Why:** Same Thursday breaks as `S04`, adds a campus-free Wednesday recovery day (+24h turnaround), and keeps all online lectures (Mon/Wed/Fri) on non-campus days.

## Allocate+ Preference Ladder (Maximize 2-Day Survival)

| Subject | 1st Pref | 2nd Pref | 3rd Pref | 4th (Optional) |
|---|---|---|---|---|
| **42174 AIS** | `01` (Wed 6–9 pm) | `02` (Tue 6–9 pm, if open) | — | — |
| **42028 DL** | `07` (Wed 3–6 pm) | `10` (Wed 3–6 pm) | `04` (Thu 10 am–1 pm) | `08` (Thu 3–6 pm) |
| **42050 SAS** | `03` (Thu 4–5:30 pm) | `02` (Thu 1:30–3 pm) | `01` (Thu 12–1:30 pm) | `05` (Thu 7–8:30 pm) |
| **49016 TIM** | `10` (Thu 6–8 pm) | `07` (Thu 12–2 pm) | `08` (Tue 12–2 pm) | `02` (Mon 4–6 pm) |

Lock in 2 campus days using this hub ladder first (79.4%–84.7% 2-day survival vs. 57.2% if ranking Plan A first), then swap to `S04` or `C03` in *Review & Adjust* if seats are open.

## Files

- `index.html` — Page layout, filter pills, Focus View, and Compare All Weeks view
- `styles.css` — Light-mode theme, proportional weekly grid, and top-pick highlight styles
- `app.js` — Verified slot definitions, 24 clash-free schedules, and dynamic schedule rendering
- `Autumn-2027-Timetable-Options.md` — Source timetable data and notes
