# UTS_TimeTable

Interactive light-mode weekly timetable explorer for **UTS Autumn 2027** subjects:

- **42028** Deep Learning and Convolutional Neural Networks (`DL`)
- **42050** SAS Predictive Business Analytics (`SAS`)
- **42174** Artificial Intelligence Studio (`AIS`)
- **49016** Technology and Innovation Management (`TIM`)

All 29 included schedules were verified exhaustively across all 1,100 time-slot combinations (1,430 class-section combinations) with zero on-campus or live-lecture overlaps.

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

## AW Backup Plans (If `TIM 07`, `DL 08`, or `SAS 05` Fills)

| If This Fills | Best Safe Backup (Wed + Thu) | Best Tue AIS Backup (If `AIS 02` Opens) |
|---|---|---|
| **`TIM 07`** (Thu 12–2) | **`S03`** (`SAS 01` + `DL 08` + `TIM 10`) or **`3D-3`** (3-day: Tue `TIM 08` + untouched Thu) | **`C07`** (Tue `TIM 08` + `AIS 02`; untouched Thu `DL 08` + `SAS 05`) |
| **`DL 08`** (Thu 3–6) | **`S06`** (`TIM 07` + `SAS 03` + `DL 01/09`, 2x DL) or **`S05`** (Thu done 5:30 pm) | **`C06`** (Tue `AIS 02`; Thu `TIM 07` + `SAS 03` + `DL 01/09`) |
| **`SAS 05`** (Thu 7–8:30) | **`S06`** (keeps `TIM 07`) or **`S03` / `S01`** (keeps `DL 08`) | **`C08`** (Tue `TIM 08` + `AIS 02`; Thu `SAS 01` + `DL 08`, done 6 pm) |
| **ALL THREE** (`TIM 07`, `DL 08`, `SAS 05`) | **`S07`** (`DL 13` + `SAS 03` + `TIM 10`, zero back-to-back) or **`S02`** (79.4% survival) | **`C04`** (Tue `AIS 02` twin of `S07`) or **`C10`** (Tue `TIM 08` + `AIS 02`; Thu `DL 04` + `SAS 02`, done 3 pm) |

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
- `app.js` — Verified slot definitions, 29 clash-free schedules, and dynamic schedule rendering
- `Autumn-2027-Timetable-Options.md` — Source timetable data and notes
