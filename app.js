'use strict';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const START_MIN = 540;   // 9:00 AM
const END_MIN = 1260;    // 9:00 PM
const TOTAL_MINS = END_MIN - START_MIN; // 720 mins (12 hours)
const WORK_START = 540;  // 9:00 AM
const WORK_END = 1020;   // 5:00 PM
const LUNCH_START = 720; // 12:00 PM
const LUNCH_END = 780;   // 1:00 PM

const SUBJECT_META = {
  DL: {
    name: 'Deep Learning and Convolutional Neural Networks',
    code: '42028_AUT_U_1_S',
    activity: 'Computer Lab',
    location: 'City (U) · room TBA',
    lecLoc: 'ONLINE015'
  },
  SAS: {
    name: 'SAS Predictive Business Analytics',
    code: '42050_AUT_U_1_S',
    activity: 'Computer Lab',
    location: 'City (U) · room TBA',
    lecLoc: 'ONLINE059'
  },
  AIS: {
    name: 'Artificial Intelligence Studio',
    code: '42174_AUT_U_1_S',
    activity: 'Studio',
    location: 'CB15.04 (ALA studio)',
    lecLoc: ''
  },
  TIM: {
    name: 'Technology and Innovation Management',
    code: '49016_AUT_U_1_S',
    activity: 'Tutorial',
    location: 'City (U) · room TBA',
    lecLoc: 'ONLINE060'
  }
};

const ICONS = {
  doc: '<svg class="uts-ico" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1zm5 1.3V5.5h2.7L9 2.8z"/></svg>',
  code: '<svg class="uts-ico" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 3a1 1 0 0 1 1-1h4.5v12H3a1 1 0 0 1-1-1V3zm6.5-1H13a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8.5V2z"/></svg>',
  type: '<svg class="uts-ico" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5h5v5H2v-5zm7 0h5v5H9v-5zM2 9.5h5v5H2v-5zm7 0h5v5H9v-5z"/></svg>',
  pin: '<svg class="uts-ico" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.3 4.5 8.5 4.5 8.5s4.5-5.2 4.5-8.5A4.5 4.5 0 0 0 8 1.5zm0 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z"/></svg>',
  cam: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h6A1.5 1.5 0 0 1 11 4.5v1.6l2.4-1.5A.7.7 0 0 1 14.5 5.2v5.6a.7.7 0 0 1-1.1.6L11 9.9v1.6A1.5 1.5 0 0 1 9.5 13h-6A1.5 1.5 0 0 1 2 11.5v-7z"/></svg>'
};

const LECTURES = [
  { day: 'Mon', start: 780, end: 840, subj: 'TIM', label: 'TIM Lec (Online)', isLecture: true },
  { day: 'Wed', start: 780, end: 870, subj: 'DL',  label: 'DL Lec (Online)',  isLecture: true },
  { day: 'Fri', start: 810, end: 900, subj: 'SAS', label: 'SAS Lec (Online)', isLecture: true }
];

const SLOTS = {
  DL: {
    '07/10': { day: 'Wed', start: 900,  end: 1080 },
    '02/11': { day: 'Wed', start: 1080, end: 1260 },
    '04':    { day: 'Thu', start: 600,  end: 780  },
    '13':    { day: 'Thu', start: 660,  end: 840  },
    '08':    { day: 'Thu', start: 900,  end: 1080 },
    '01/09': { day: 'Thu', start: 1080, end: 1260 },
    '12':    { day: 'Fri', start: 600,  end: 780  },
    '05':    { day: 'Fri', start: 630,  end: 810  },
    '06':    { day: 'Fri', start: 900,  end: 1080 },
    '03':    { day: 'Fri', start: 1080, end: 1260 }
  },
  SAS: {
    '01': { day: 'Thu', start: 720,  end: 810  },
    '02': { day: 'Thu', start: 810,  end: 900  },
    '03': { day: 'Thu', start: 960,  end: 1050 },
    '04': { day: 'Thu', start: 1050, end: 1140, greyed: true },
    '05': { day: 'Thu', start: 1140, end: 1230 }
  },
  AIS: {
    '02': { day: 'Tue', start: 1080, end: 1260, greyed: true },
    '01': { day: 'Wed', start: 1080, end: 1260 }
  },
  TIM: {
    '01': { day: 'Mon', start: 840,  end: 960  },
    '02': { day: 'Mon', start: 960,  end: 1080 },
    '03': { day: 'Mon', start: 1080, end: 1200 },
    '08': { day: 'Tue', start: 720,  end: 840  },
    '11': { day: 'Wed', start: 1080, end: 1200 },
    '07': { day: 'Thu', start: 720,  end: 840  },
    '10': { day: 'Thu', start: 1080, end: 1200 },
    '04': { day: 'Fri', start: 600,  end: 720  },
    '05': { day: 'Fri', start: 720,  end: 840  },
    '06': { day: 'Fri', start: 840,  end: 960  },
    '09': { day: 'Fri', start: 960,  end: 1080 }
  }
};

const SCHEDULES = [
  // ★ AW PREFERRED TOP TWO (PINNED AT TOP)
  {
    id: 'S04', code: 'S04', title: 'S04 — AW Preferred #1 (AIS on Wed + Thu Breaks)',
    tag: '★ AW Preferred #1', topPick: 1, cats: ['top', 'top2', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '05', AIS: '01', TIM: '07' },
    summary: 'AW Preferred #1 (Safe 2-day): Wed AIS 01 + Thu with two 60-min meal breaks, max 3.0h nonstop, 11.5h campus span, and Mon/Tue/Wed daytime/Fri free for work.',
    pros: [
      'All classes currently open/safe (uses AIS 01 Wed 6–9 pm)',
      'No 6+ hr marathon: max continuous block is 3.0h with zero 0-min transitions',
      'Two symmetric 60-min breaks on Thursday (2–3 pm & 6–7 pm)',
      'Mon, Tue, Wed (9–5 w/ 1h buffer), and Fri completely free for work'
    ],
    cons: [
      'Back-to-back campus evenings (Wed 9:00 pm → Thu 12:00 pm = 15.0h recovery; Thu finishes 8:30 pm)',
      'Single-section slots: lock Hub ladder first in Allocate+, then swap in Review & Adjust'
    ]
  },
  {
    id: 'C03', code: 'C03', title: 'C03 — AW Preferred #2 (S04 Tue AIS Variant)',
    tag: '★ AW Preferred #2', topPick: 2, cats: ['top', 'top2', 'cond', 'work2d'], safe: false,
    picks: { DL: '08', SAS: '05', AIS: '02', TIM: '07' },
    summary: 'AW Preferred #2 (Tuesday AIS variant of S04): moves AI Studio to Tuesday (AIS 02, 6–9 pm) for a full campus-free Wednesday recovery day (+24h turnaround) and 100% online/campus day separation.',
    pros: [
      'Zero consecutive campus days: Tue + Thu with Wednesday completely off campus!',
      '100% separation between online lectures (Mon/Wed/Fri) and campus days (Tue/Thu)',
      '39.0h recovery between Tue 9 pm AIS and Thu 12 pm TIM (+24h more than S04)',
      'Same clean Thursday pacing as S04 (two 60-min breaks, max 3.0h nonstop) + Mon/Tue 9–5/Wed/Fri free'
    ],
    cons: [
      'Requires greyed-out AIS 02 (Tue 6–9 pm) to unlock or waitlist — check status in Allocate+',
      '6.5h of classes on Thursday finishing at 8:30 pm'
    ]
  },

  // Remaining 11 Safe 2-Day (Wed + Thu) — AW Backups first!
  {
    id: 'S03', code: 'S03', title: 'S03 — AW Backup (If TIM 07 or SAS 05 Full)',
    tag: 'Backup: If TIM 07/SAS 05 Full', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '01', AIS: '01', TIM: '10' },
    summary: 'Best Safe 2-day pivot if TIM 07 or SAS 05 fills: keeps DL 08, adds a 90-min Thu lunch break, finishes 8:00 pm Thu, and keeps Mon/Tue/Wed 9–5/Fri free.',
    pros: [
      'Keeps DL 08 intact; 90-min lunch/study break (1:30–3:00 pm) before DL 08',
      'Finishes Thursday at 8:00 pm (30m earlier than S04) with no Wed lecture squeeze',
      '4 full 9–5 workdays free (Mon, Tue, Wed w/ 1h buffer, Fri)'
    ],
    cons: [
      'Has a 5.0h back-to-back Thu evening run (DL 08 3–6 pm → TIM 10 6–8 pm)'
    ]
  },
  {
    id: 'S06', code: 'S06', title: 'S06 — AW Backup (If DL 08 or SAS 05 Full · 2x DL)',
    tag: 'Backup: If DL 08/SAS 05 Full', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '01/09', SAS: '03', AIS: '01', TIM: '07' },
    summary: 'Best zero-marathon Safe pivot if DL 08 or SAS 05 fills: keeps TIM 07 and uses double-capacity DL 01/09 (Thu 6–9 pm).',
    pros: [
      'Double-capacity DL slot (01 & 09) + zero back-to-back transitions (max 3.0h nonstop)',
      'Keeps TIM 07 untouched, no Wed lecture squeeze, 4 full 9–5 workdays free',
      '2h Thu midday break (2–4 pm) works for a short City Campus shift or study'
    ],
    cons: [
      'Two consecutive 9:00 pm finishes (Wed & Thu)'
    ]
  },
  {
    id: 'S07', code: 'S07', title: 'S07 — AW Worst-Case Backup (If ALL 3 Thu Slots Full)',
    tag: 'Backup: Worst Case (All 3 Full)', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '13', SAS: '03', AIS: '01', TIM: '10' },
    summary: 'Zero overlap with TIM 07, DL 08, or SAS 05 — closest zero-marathon twin to S04 on 2 Safe days, finishing Thu at 8:00 pm.',
    pros: [
      'Uses ZERO of TIM 07, DL 08, or SAS 05 — survives all three filling at once',
      'Zero back-to-back runs (max 3.0h nonstop), no Wed lecture squeeze, finishes 8:00 pm Thu',
      '4 full 9–5 workdays free (Mon, Tue, Wed, Fri) + 2h Thu midday break (2–4 pm)'
    ],
    cons: [
      '14.0h Wed 9 pm → Thu 11 am overnight turnaround is slightly tighter than S04 (15.0h)'
    ]
  },
  {
    id: 'S01', code: 'S01', title: 'S01 (Plan A) — Most Compact 2-Day & 4.5-Day Workweek',
    tag: 'Min Span (9.5h)', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '02', AIS: '01', TIM: '10' },
    summary: 'Exact 9.5h theoretical minimum span (zero campus dead time), 142h off campus, and 4.5 workdays free — via a 6.5h nonstop Thu.',
    pros: [
      '100% campus utilization (9.5h class = 9.5h span, zero breaks)',
      'Maximum 142.0h (5d 22h) continuous stretch off campus (Thu 8 pm → Wed 6 pm)',
      '4.5 workdays free: Mon, Tue, Wed, Fri + Thu morning until 12:30 pm'
    ],
    cons: [
      'Brutal 6.5h nonstop Thursday marathon (1:30–8:00 pm) with two 0-min room changes',
      'Fragile Allocate+ preference #1 (29.9% clash risk if ranked first)'
    ]
  },
  {
    id: 'S02', code: 'S02', title: 'S02 (Runner-Up) — #1 Allocate+ Resilient & Off-Peak',
    tag: 'Backup: 79.4% Survival', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '07/10', SAS: '03', AIS: '01', TIM: '10' },
    summary: 'Most resilient worst-case backup (uses ZERO of TIM 07/DL 08/SAS 05, 2x DL capacity, 3/3 local swaps) with 0/4 peak commutes and Thu free until 4 pm.',
    pros: [
      '#1 Allocate+ survival (79.4%) using double-capacity DL 07/10 + hub SAS 03',
      '0/4 peak-hour commute trips and 19.0h Wed 9 pm → Thu 4 pm sleep recovery',
      'Only 30m internal gap (10.0h raw span); survives all 3 S04 Thu slots filling'
    ],
    cons: [
      'Wed 30m lecture squeeze: online DL lec ends 2:30 pm → lab starts 3:00 pm (8.0h Wed on campus)',
      '6.0h nonstop Wed evening marathon (3:00–9:00 pm, zero dinner break)'
    ]
  },
  {
    id: 'S05', code: 'S05', title: 'S05 — Only Safe 2-Day Finishing Thu by 5:30 pm',
    tag: 'Backup: Free Thu Night', awBackup: true, cats: ['top', 'backups', 'safe2d', 'work2d'], safe: true,
    picks: { DL: '07/10', SAS: '03', AIS: '01', TIM: '07' },
    summary: 'Early-Thursday backup if DL 08 or SAS 05 fills: keeps TIM 07 and finishes Thursday by 5:30 pm (only 1 late night all week).',
    pros: [
      'Home by 5:30 pm Thursday (great rest before a full Friday workday)',
      '#2 most resilient Allocate+ setup (3/3 local 2-day swaps, 2x DL capacity)'
    ],
    cons: [
      'Wed 30m online lecture squeeze + 6.0h nonstop Wed evening (3–9 pm)',
      '120-min midday gap on Thursday (2:00–4:00 pm)'
    ]
  },
  {
    id: 'S08', code: 'S08', title: 'S08 — 0/4 Sydney Opal Peak-Fare 2-Day',
    tag: '0/4 Opal Peak', cats: ['safe2d'], safe: true,
    picks: { DL: '07/10', SAS: '02', AIS: '01', TIM: '10' },
    summary: 'Every trip avoids Sydney Opal peak-fare windows (6:30–10 am & 3–7 pm), at the cost of a 3-hr Thu gap.',
    pros: [
      '0/4 peak commute legs and 0/4 Opal peak-fare trips',
      '2x DL capacity + 16.5h Wed→Thu turnaround'
    ],
    cons: [
      '180-min (3-hour) Thursday dead gap (3:00–6:00 pm)',
      'Wed 30m lecture squeeze + 6.0h Wed marathon'
    ]
  },
  {
    id: 'S09', code: 'S09', title: 'S09 — Early-Start Thu Split A (Dominated)',
    tag: 'Dominated', cats: ['safe2d'], safe: true,
    picks: { DL: '04', SAS: '02', AIS: '01', TIM: '10' },
    summary: '10:00 am Thu start yields a tight 13h overnight turnaround plus a 3-hr afternoon gap.',
    pros: ['Zero back-to-back classes; no Wed squeeze'],
    cons: ['13.0h Wed 9 pm → Thu 10 am sleep crunch', '180-min Thu dead gap (3–6 pm)']
  },
  {
    id: 'S10', code: 'S10', title: 'S10 — Early-Start Thu Split B (Dominated)',
    tag: 'Dominated', cats: ['safe2d'], safe: true,
    picks: { DL: '04', SAS: '03', AIS: '01', TIM: '10' },
    summary: 'Same 10:00 am–8:00 pm Thu span as S09 with the 3-hr gap between 1:00 pm and 4:00 pm.',
    pros: ['Zero back-to-back classes; uses hub SAS 03'],
    cons: ['13.0h Wed 9 pm → Thu 10 am sleep crunch', '180-min Thu dead gap (1–4 pm)']
  },
  {
    id: 'S11', code: 'S11', title: 'S11 — Long Thu Gap A (Dominated)',
    tag: 'Dominated', cats: ['safe2d'], safe: true,
    picks: { DL: '07/10', SAS: '01', AIS: '01', TIM: '10' },
    summary: 'Creates a 4.5-hour Thursday dead gap on top of the Wed 6h marathon and squeeze.',
    pros: ['2x DL capacity; finishes Thu at 8:00 pm'],
    cons: ['270-min (4.5h) Thu dead gap (1:30–6:00 pm)', 'Wed 30m squeeze + 6h marathon']
  },
  {
    id: 'S12', code: 'S12', title: 'S12 — Longest Thu Gap B (Dominated)',
    tag: 'Dominated', cats: ['safe2d'], safe: true,
    picks: { DL: '07/10', SAS: '05', AIS: '01', TIM: '07' },
    summary: '5.0-hour Thursday dead gap (2:00–7:00 pm) plus Wed 6h marathon and squeeze.',
    pros: ['2x DL capacity'],
    cons: ['300-min (5.0h) Thu dead gap', 'Wed 30m squeeze + 6h marathon']
  },

  // 3-Day Comfort & 2-Whole-Workday Options (Safe)
  {
    id: '3D-3', code: '3D-3', title: '3D-3 — Safe 1-Swap Backup If TIM 07 Full (Tue+Wed+Thu)',
    tag: 'Backup: 3-Day If TIM 07 Full', awBackup: true, cats: ['backups', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '05', AIS: '01', TIM: '08' },
    summary: 'Keeps DL 08 + SAS 05 completely untouched on Thursday (starts 3:00 pm, 60m dinner break) and moves TIM to Tue 12–2 pm (ideal for a Tue City Campus shift).',
    pros: [
      '1-class swap from S04: keeps DL 08 + SAS 05 untouched on Thursday',
      '18.0h Wed 9 pm → Thu 3 pm recovery; Mon & Fri completely free for work',
      'Zero back-to-back transitions (max 3.0h nonstop); attach a Tue City Campus shift'
    ],
    cons: [
      '3 campus days instead of 2; consecutive late nights Wed 9 pm & Thu 8:30 pm'
    ]
  },
  {
    id: '3D-1', code: '3D-1', title: '3D-1 — Plan B 1-Swap Upgrade (Mon & Fri Free)',
    tag: '#1 Safe Comfort (89.5)', cats: ['top', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '02', AIS: '01', TIM: '08' },
    summary: 'Swapping Plan B’s DL 04 → DL 08 fixes its 13h sleep crunch (+3.5h sleep), keeps Mon & Fri completely off campus, and shrinks span to 9.5h.',
    pros: [
      '#1 Safe comfort score (89.5/100); Mon & Fri 100% free for work',
      'Done by 6:00 pm Thursday before Friday work; only 1 late night (Wed 9 pm)',
      '16.5h Wed→Thu recovery (earliest start all week is 12:00 pm)'
    ],
    cons: [
      '3 campus days instead of 2; one 0-min Thu transition (SAS 02 → DL 08, 4.5h straight)'
    ]
  },
  {
    id: '3D-2T', code: '3D-2T', title: '3D-2T — Zero-Rush Mon & Fri Work (Tue–Thu Uni)',
    tag: 'Zero Rush · 87.0', cats: ['work2d'], safe: true,
    picks: { DL: '08', SAS: '01', AIS: '01', TIM: '08' },
    summary: 'Mon & Fri off campus for work with zero back-to-back classes and a 90-min Thu lunch + DL lab prep break.',
    pros: [
      'Mon & Fri completely free for work; done 6:00 pm Thu',
      'Zero back-to-back transitions (max 3.0h continuous) + 15.0h Wed→Thu recovery'
    ],
    cons: [
      '3 campus days; 90-min Thu break stretches Thu span to 6.0h (12–6 pm)'
    ]
  },
  {
    id: '3D-2M', code: '3D-2M', title: '3D-2M — Zero-Rush Tue & Fri Work (No 3-in-a-Row)',
    tag: 'Tue+Fri Work', cats: ['top', 'work2d'], safe: true,
    picks: { DL: '08', SAS: '01', AIS: '01', TIM: '02' },
    summary: 'Ideal if you work Tue + Fri: Tuesday has zero classes AND zero online lectures, never 3 campus days in a row, done 6 pm Thu.',
    pros: [
      'Tuesday is 100% clear (no campus classes and no online lectures) + Friday off campus',
      'Never 3 consecutive campus days; zero back-to-back transitions; 1 late night',
      '≥120m online lecture buffers everywhere; done by 6:00 pm Thu'
    ],
    cons: [
      '3 campus days; same-day Mon TIM tutorial (+2h after Mon lecture)'
    ]
  },
  {
    id: '3D-Hyb', code: '3D-Hyb', title: '3D-Hyb — Mon & Tue Work + Lightest Uni (Max 3.5h/d)',
    tag: 'Mon+Tue Work', cats: ['top', 'work2d'], safe: true,
    picks: { DL: '12', SAS: '03', AIS: '01', TIM: '10' },
    summary: 'Mon & Tue completely free for back-to-back workdays; caps every uni day at ≤3.5h and finishes Friday at 1:00 pm (watch Fri SAS recorded).',
    pros: [
      'Mon & Tue 100% campus-free for work + Friday free from 1:00 pm',
      'Lightest daily workload possible (max 3.5h/day, max 4.0h span, zero back-to-back)',
      '+43.5h (~2 days) DL study digestion; watching Fri SAS recorded has zero lag penalty'
    ],
    cons: [
      'Fri DL 12 ends 30 min before live Fri SAS lecture (watch recorded over weekend)',
      '2 consecutive late nights (Wed 9 pm & Thu 8 pm)'
    ]
  },
  {
    id: '3D-LiveWork', code: '3D-Live', title: '3D-LiveWork — Strict Zero-Live-Lecture Tue & Thu 9–5',
    tag: 'No Lec During Work', cats: ['work2d'], safe: true,
    picks: { DL: '03', SAS: '05', AIS: '01', TIM: '09' },
    summary: 'Only Safe pattern keeping two whole 9–5 workdays (Tue & Thu) free of BOTH campus classes and live online lectures.',
    pros: [
      'Tue completely empty + Thu 9–5 completely free (2-hr buffer before 7 pm SAS 05)',
      'All 3 online lectures watched live without touching your Tue/Thu workdays',
      '9.5h total campus span, zero gaps'
    ],
    cons: [
      '3 campus evenings (Wed 9 pm, Thu 8:30 pm, Fri 9 pm); Thu 7 pm–Fri 4 pm finishes late'
    ]
  },
  {
    id: 'PlanB', code: 'Plan B', title: 'Plan B (Audit) — Original Plan B (13h Sleep Trap)',
    tag: 'Audit · 13h Crunch', cats: ['work2d'], safe: true,
    picks: { DL: '04', SAS: '02', AIS: '01', TIM: '08' },
    summary: 'From your original notes: Mon & Fri off campus and early 3 pm Thu finish, but Wed 9 pm → Thu 10 am leaves only 13.0h door-to-door.',
    pros: [
      'Mon & Fri off campus; Thu finishes early at 3:00 pm with a 30-min lunch break',
      'Zero back-to-back transitions and 210m Wed lecture buffer'
    ],
    cons: [
      'SEVERE 13.0h Wed 9:00 pm → Thu 10:00 am turnaround before a 3h Deep Learning lab',
      'Swap DL 04 → DL 08 (3D-1) to gain +3.5h sleep and +11.5 comfort points'
    ]
  },

  // Full-Time 9-5 Work
  {
    id: 'FT-Safe', code: 'FT-Safe', title: 'FT-Safe — Full-Time 9–5 Job (All Starts ≥ 6:00 pm)',
    tag: '5 Full 9–5 Days', cats: ['top', 'fulltime'], safe: true,
    picks: { DL: '03', SAS: '05', AIS: '01', TIM: '03' },
    summary: 'The ONLY Safe schedule leaving all 5 Mon–Fri 9–5 workdays completely free with a full 1-hour evening commute buffer.',
    pros: [
      'All 5 full 9–5 business days completely free of campus classes (≥6:00 pm starts)',
      'Zero gaps, zero back-to-back transitions, zero live-lecture clashes'
    ],
    cons: [
      'Requires 4 campus evenings/week (proven minimum for ≥5:30 pm starts)',
      'Uses Friday evening (DL 03 6–9 pm); Wed & Fri lectures watched recorded'
    ]
  },
  {
    id: 'FT-Flex', code: 'FT-Flex', title: 'FT-Flex — Full-Time w/ 1 Early Thu Finish (3 Days)',
    tag: '4.8 Days · Fri Free', cats: ['top', 'fulltime'], safe: true,
    picks: { DL: '01/09', SAS: '03', AIS: '01', TIM: '03' },
    summary: 'Finishing work early just once (Thu ~3:15 pm) drops campus days from 4 → 3 and gives back Friday night.',
    pros: [
      'Mon, Tue, Wed, Fri 9–5 completely free (≥6 pm starts) + Thu until ~3:15 pm',
      'Saves 1 full commute/week and keeps Friday evening free (93h Thu 9p → Mon 6p)',
      'Double-capacity DL 01/09 + 30-min dinner gap on Thu'
    ],
    cons: [
      'Requires leaving work ~3:15 pm on Thursday; 3 late nights (Mon/Wed/Thu)'
    ]
  },

  // Conditional (If AIS 02 Tue 6-9 pm unlocks — note C03 is pinned at top!)
  {
    id: 'C07', code: 'C07', title: 'C07 — Tue AIS 1-Swap Backup (If TIM 07 Full)',
    tag: 'Tue Backup: If TIM 07 Full', awBackup: true, cats: ['backups', 'cond', 'work2d'], safe: false,
    picks: { DL: '08', SAS: '05', AIS: '02', TIM: '08' },
    summary: '1-class swap from C03: moves TIM 07 → TIM 08 (Tue 12–2 pm) so you stay on 2 days (Tue+Thu), keep DL 08 + SAS 05 untouched, and slot a 4h City Campus shift Tue 2–6 pm.',
    pros: [
      'Stays on 2 campus days (Tue + Thu) with Wednesday completely off campus',
      'Keeps DL 08 + SAS 05 untouched (Thu starts 3:00 pm, 60m dinner break, max 3.0h nonstop)',
      '4-hr Tue gap (2–6 pm) pairs cleanly with a City Campus shift + Mon/Wed/Fri free'
    ],
    cons: [
      'Requires greyed-out AIS 02 unlock; long Tuesday span (12–9 pm) if not working in the gap'
    ]
  },
  {
    id: 'C08', code: 'C08', title: 'C08 — Tue AIS Backup (If TIM 07 & SAS 05 Full · Thu 6p)',
    tag: 'Tue Backup: Thu Done 6p', awBackup: true, cats: ['backups', 'cond', 'work2d'], safe: false,
    picks: { DL: '08', SAS: '01', AIS: '02', TIM: '08' },
    summary: 'Keeps DL 08 on 2 days (Tue+Thu) if both TIM 07 and SAS 05 fill: finishes Thursday at 6:00 pm with a 90-min break and Mon/Wed/Fri completely free.',
    pros: [
      'Only 1 late night all week (Tue 9 pm); Thursday finishes at 6:00 pm',
      'Zero back-to-back runs (90m Thu lunch break) + Mon/Wed/Fri completely off campus',
      '4-hr Tue gap (2–6 pm) fits a paid City Campus work shift'
    ],
    cons: [
      'Requires greyed-out AIS 02 unlock; 4-hr Tuesday gap between TIM 08 and AIS 02'
    ]
  },
  {
    id: 'C06', code: 'C06', title: 'C06 — Tue AIS Backup (If DL 08 or SAS 05 Full · 2x DL)',
    tag: 'Tue Backup: If DL 08 Full', awBackup: true, cats: ['backups', 'cond', 'work2d'], safe: false,
    picks: { DL: '01/09', SAS: '03', AIS: '02', TIM: '07' },
    summary: 'Tuesday AIS twin of S06: keeps TIM 07, uses double-capacity DL 01/09 (Thu 6–9 pm), and gives a campus-free Wednesday recovery day.',
    pros: [
      'Double-capacity DL slot (01 & 09) + zero back-to-back runs (max 3.0h nonstop)',
      'Zero consecutive campus days (Tue + Thu, Wed off!) + 100% online/campus day separation',
      'Mon, Tue (9–5), Wed, and Fri completely free for work'
    ],
    cons: [
      'Requires greyed-out AIS 02 unlock; Thu finishes at 9:00 pm with a 2h midday gap'
    ]
  },
  {
    id: 'C04', code: 'C04', title: 'C04 — Tue AIS Worst-Case Backup (If ALL 3 Thu Slots Full)',
    tag: 'Tue Backup: Worst Case', awBackup: true, cats: ['backups', 'cond', 'work2d'], safe: false,
    picks: { DL: '13', SAS: '03', AIS: '02', TIM: '10' },
    summary: 'Tuesday AIS twin of S07: zero overlap with TIM 07, DL 08, or SAS 05, zero back-to-back runs, campus-free Wednesday, and 8:00 pm Thu finish.',
    pros: [
      'Uses ZERO of TIM 07, DL 08, or SAS 05 while staying on 2 non-consecutive days (Tue+Thu)',
      'Zero back-to-back runs (max 3.0h nonstop) + 38.0h Tue 9 pm → Thu 11 am recovery',
      'Mon, Tue (9–5), Wed, and Fri free; finishes Thu at 8:00 pm'
    ],
    cons: [
      'Requires greyed-out AIS 02 unlock; 2h Thu afternoon gap (2–4 pm)'
    ]
  },
  {
    id: 'C01', code: 'C01', title: 'C01 — Compact 9.5h Tue+Thu Mirror (If AIS 02 Unlocks)',
    tag: 'Rested Plan A', cats: ['cond'], safe: false,
    picks: { DL: '08', SAS: '02', AIS: '02', TIM: '10' },
    summary: 'Strictly dominates Plan A: identical 9.5h minimum span, but enters Thursday rested after a campus-free Wednesday.',
    pros: [
      '9.5h theoretical minimum campus span + 100% online/campus day separation',
      '40.5h recovery between Tue 9 pm AIS and Thu 1:30 pm SAS; 4.5 workdays free'
    ],
    cons: [
      'Requires AIS 02 unlock; still has a 6.5h nonstop Thursday marathon'
    ]
  },
  {
    id: 'C10', code: 'C10', title: 'C10 — Tue AIS City-Campus Shift Combo (Worst Case · Thu 3p)',
    tag: 'Tue Backup: Thu Done 3p', awBackup: true, cats: ['top', 'backups', 'cond', 'work2d'], safe: false,
    picks: { DL: '04', SAS: '02', AIS: '02', TIM: '08' },
    summary: 'Highest comfort score among all 2-day schedules: finishes Thursday at 3:00 pm with only 1 late night and Mon/Wed/Fri free for work.',
    pros: [
      'Only 1 late night all week; Thursday finishes at 3:00 pm (37.0h Tue→Thu recovery)',
      'Mon, Wed, Fri completely off campus for work; avoids Thu TIM bottleneck'
    ],
    cons: [
      'Requires AIS 02 unlock; forces a 4-hour (240m) gap on Tuesday (2–6 pm)'
    ]
  },
  {
    id: 'C-3D', code: 'C-3D', title: 'C-3D — Zero-Penalty 3-Day Perfection (100/100)',
    tag: '100/100 Comfort', cats: ['top', 'cond'], safe: false,
    picks: { DL: '04', SAS: '02', AIS: '02', TIM: '02' },
    summary: 'Scores 100/100 across all 7 wellbeing criteria: Wed & Fri off campus, Thu done at 3 pm, 24h+ turnarounds, 30m lunch break.',
    pros: [
      'Zero deductions across all 7 comfort & sleep criteria (24h Mon→Tue, 37h Tue→Thu)',
      'Wednesday & Friday off campus; Thu finishes at 3:00 pm; ≥120m online buffers'
    ],
    cons: [
      '3 campus days (Mon, Tue, Thu); requires greyed-out AIS 02 to unlock'
    ]
  }
];

const state = {
  view: 'focus',
  cat: 'top',
  selectedId: 'S04',
  showLectures: true,
  highlightWorkdays: true
};

function fmtTime(mins) {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

function fmtShort(mins) {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h24 >= 12 ? 'p' : 'a';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12}${ampm}` : `${h12}:${String(m).padStart(2, '0')}${ampm}`;
}

function computeMetrics(sched) {
  const byDay = {};
  DAYS.forEach(d => { byDay[d] = []; });

  ['DL', 'SAS', 'AIS', 'TIM'].forEach(subj => {
    const cid = sched.picks[subj];
    const slot = SLOTS[subj][cid];
    byDay[slot.day].push({ subj, cid, ...slot });
  });

  const campusDays = [];
  const freeWorkdays = [];
  let totalSpanMin = 0;
  let totalGapMin = 0;
  let maxRunMin = 0;
  let zeroTrans = 0;
  const gapsDetail = [];

  DAYS.forEach(d => {
    const evs = byDay[d].sort((a, b) => a.start - b.start);
    const hasDaytimeCampus = evs.some(e => e.start < WORK_END && e.end > WORK_START);
    if (!hasDaytimeCampus) freeWorkdays.push(d);

    if (evs.length === 0) return;
    campusDays.push(d);
    totalSpanMin += evs[evs.length - 1].end - evs[0].start;

    let curRun = evs[0].end - evs[0].start;
    for (let i = 1; i < evs.length; i++) {
      const gap = evs[i].start - evs[i - 1].end;
      totalGapMin += gap;
      gapsDetail.push({ day: d, start: evs[i - 1].end, end: evs[i].start, mins: gap });
      if (gap === 0) {
        zeroTrans++;
        curRun += evs[i].end - evs[i].start;
      } else {
        if (curRun > maxRunMin) maxRunMin = curRun;
        curRun = evs[i].end - evs[i].start;
      }
    }
    if (curRun > maxRunMin) maxRunMin = curRun;
  });

  let minTurnaroundH = null;
  for (let i = 0; i < DAYS.length - 1; i++) {
    const d1 = byDay[DAYS[i]];
    const d2 = byDay[DAYS[i + 1]];
    if (d1.length && d2.length) {
      const tH = (1440 - d1[d1.length - 1].end + d2[0].start) / 60;
      if (minTurnaroundH === null || tH < minTurnaroundH) minTurnaroundH = tH;
    }
  }

  let minLecBuf = null;
  let wedSqueeze = false;
  LECTURES.forEach(lec => {
    byDay[lec.day].forEach(ev => {
      const buf = ev.start >= lec.end ? ev.start - lec.end : lec.start - ev.end;
      if (minLecBuf === null || buf < minLecBuf) minLecBuf = buf;
      if (lec.day === 'Wed' && buf < 60) wedSqueeze = true;
    });
  });

  const rawSpanH = totalSpanMin / 60;
  const effSpanH = wedSqueeze ? rawSpanH + 2.0 : rawSpanH;

  return {
    byDay,
    campusDays,
    freeWorkdays,
    daysCount: campusDays.length,
    rawSpanH,
    effSpanH,
    totalGapMin,
    maxRunH: maxRunMin / 60,
    zeroTrans,
    gapsDetail,
    minTurnaroundH,
    minLecBuf,
    wedSqueeze
  };
}

function getFilteredSchedules() {
  if (state.cat === 'all') return SCHEDULES;
  if (state.cat === 'days2') return SCHEDULES.filter(s => computeMetrics(s).daysCount === 2);
  if (state.cat === 'days3') return SCHEDULES.filter(s => computeMetrics(s).daysCount === 3);
  return SCHEDULES.filter(s => s.cats.includes(state.cat));
}

function groupSchedulesByDays(items) {
  const buckets = new Map();
  items.forEach(s => {
    const m = computeMetrics(s);
    const key = m.daysCount;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push({ s, m });
  });
  return Array.from(buckets.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([daysCount, entries]) => ({
      daysCount,
      label: daysCount === 2
        ? '2 Campus Days — Fewest Trips'
        : daysCount === 3
          ? '3 Campus Days — Lighter Daily Load'
          : `${daysCount} Campus Days — Evening / Full-Time`,
      cls: daysCount === 2 ? 'is-2day' : daysCount === 3 ? 'is-3day' : '',
      entries
    }));
}

function renderSidebar() {
  const list = document.getElementById('schedule-list');
  const items = getFilteredSchedules();
  const groups = groupSchedulesByDays(items);
  const flatOrdered = groups.flatMap(g => g.entries.map(e => e.s));

  if (!flatOrdered.some(s => s.id === state.selectedId) && flatOrdered.length) {
    state.selectedId = flatOrdered[0].id;
  }

  list.innerHTML = groups.map(group => {
    const headerHtml = `
      <div class="day-group-header ${group.cls}">
        <span>${group.label}</span>
        <span class="day-group-count">${group.entries.length}</span>
      </div>
    `;
    const cardsHtml = group.entries.map(({ s, m }) => {
      const isSel = s.id === state.selectedId;
      const itemClass = s.topPick ? 'is-top-pick' : (s.awBackup ? 'is-aw-backup' : '');
      const tagBadge = s.topPick ? 'badge-star' : (s.awBackup ? 'badge-backup' : 'badge-info');
      return `
        <button type="button" class="sched-item ${itemClass}" data-id="${s.id}" data-selected="${isSel}">
          <div class="sched-item-top">
            <span class="sched-item-title">${s.title}</span>
            <span class="badge ${s.safe ? 'badge-safe' : 'badge-cond'}">${s.safe ? 'Safe' : 'AIS 02'}</span>
          </div>
          <div class="sched-item-meta">
            <span><strong>${m.daysCount}d</strong> (${m.campusDays.join('+')})</span>
            <span><strong>${m.freeWorkdays.length}</strong> free 9–5d</span>
            <span>Span ${m.rawSpanH.toFixed(1)}h${m.wedSqueeze ? ` (${m.effSpanH.toFixed(1)}h eff)` : ''}</span>
          </div>
          <div class="sched-item-foot">
            <span class="badge ${tagBadge}">${s.tag}</span>
            <span class="sched-item-codes">DL ${s.picks.DL} · SAS ${s.picks.SAS} · TIM ${s.picks.TIM}</span>
          </div>
        </button>
      `;
    }).join('');
    return headerHtml + cardsHtml;
  }).join('');

  list.querySelectorAll('.sched-item').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedId = btn.dataset.id;
      renderFocusView();
    });
  });
}

function fmtGapLabel(mins) {
  if (mins === 0) return '0m back-to-back';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h gap`;
  return `${h}h ${m}m gap`;
}

function renderUtsCard(ev, top, height) {
  const meta = SUBJECT_META[ev.subj];
  const isLec = Boolean(ev.isLecture);
  const isCompact = (ev.end - ev.start) <= 60;
  const codeLine = isLec ? meta.code : `${meta.code} · #${ev.cid}`;
  const actLine = isLec ? 'Online Live Recorded' : `${meta.activity} (${fmtShort(ev.start)}–${fmtShort(ev.end)})`;
  const locLine = isLec ? meta.lecLoc : meta.location;
  const camHtml = isLec ? `<div class="uts-cam-badge" title="Online Live Recorded">${ICONS.cam}</div>` : '';

  return `
    <div class="uts-event uts-${ev.subj} ${isCompact ? 'is-compact' : ''}" style="top:${top + 1}px; height:${Math.max(height - 2, 62)}px" title="${meta.name} — ${fmtTime(ev.start)}–${fmtTime(ev.end)}">
      <div class="uts-row uts-row-title">${ICONS.doc}<span class="uts-row-text">${meta.name}</span></div>
      <div class="uts-row">${ICONS.code}<span class="uts-row-text">${codeLine}</span></div>
      <div class="uts-row">${ICONS.type}<span class="uts-row-text">${actLine}</span></div>
      <div class="uts-row">${ICONS.pin}<span class="uts-row-text">${locLine}</span></div>
      ${camHtml}
    </div>
  `;
}

function renderFocusView() {
  renderSidebar();
  const s = SCHEDULES.find(x => x.id === state.selectedId) || SCHEDULES[0];
  const m = computeMetrics(s);

  // Detail header & metrics
  const warnBadges = [];
  if (m.wedSqueeze) warnBadges.push('<span class="badge badge-warn">Wed 30m online→campus squeeze</span>');
  if (m.maxRunH >= 6.0) warnBadges.push(`<span class="badge badge-warn">${m.maxRunH.toFixed(1)}h nonstop marathon</span>`);
  if (m.minTurnaroundH !== null && m.minTurnaroundH <= 13.5) warnBadges.push(`<span class="badge badge-warn">${m.minTurnaroundH.toFixed(1)}h tight sleep turnaround</span>`);
  if (!s.safe) warnBadges.push('<span class="badge badge-cond">Requires greyed-out AIS 02 unlock</span>');

  const detailEl = document.getElementById('detail-header');
  detailEl.classList.toggle('is-top-pick', Boolean(s.topPick));
  const detailTagBadge = s.topPick ? 'badge-star' : (s.awBackup ? 'badge-backup' : 'badge-info');
  detailEl.innerHTML = `
    <div class="detail-title-row">
      <h2>${s.title}</h2>
      <div class="detail-badges">
        <span class="badge ${s.safe ? 'badge-safe' : 'badge-cond'}">${s.safe ? 'Safe (Available)' : 'Conditional (AIS 02)'}</span>
        <span class="badge ${detailTagBadge}">${s.tag}</span>
        ${warnBadges.join('')}
      </div>
    </div>
    <p class="subtitle">${s.summary}</p>
    <div class="class-chips">
      <span class="class-chip chip-DL">DL ${s.picks.DL}: ${SLOTS.DL[s.picks.DL].day} ${fmtTime(SLOTS.DL[s.picks.DL].start)}–${fmtTime(SLOTS.DL[s.picks.DL].end)}</span>
      <span class="class-chip chip-SAS">SAS ${s.picks.SAS}: ${SLOTS.SAS[s.picks.SAS].day} ${fmtTime(SLOTS.SAS[s.picks.SAS].start)}–${fmtTime(SLOTS.SAS[s.picks.SAS].end)}</span>
      <span class="class-chip chip-AIS">AIS ${s.picks.AIS}: ${SLOTS.AIS[s.picks.AIS].day} ${fmtTime(SLOTS.AIS[s.picks.AIS].start)}–${fmtTime(SLOTS.AIS[s.picks.AIS].end)}</span>
      <span class="class-chip chip-TIM">TIM ${s.picks.TIM}: ${SLOTS.TIM[s.picks.TIM].day} ${fmtTime(SLOTS.TIM[s.picks.TIM].start)}–${fmtTime(SLOTS.TIM[s.picks.TIM].end)}</span>
    </div>
    <div class="metrics-grid">
      <div class="metric-box">
        <div class="metric-lbl">Campus Days</div>
        <div class="metric-val">${m.daysCount} <span class="metric-sub">${m.campusDays.join('+')}</span></div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">Free 9–5 Workdays</div>
        <div class="metric-val">${m.freeWorkdays.length} <span class="metric-sub">${m.freeWorkdays.join(', ')}</span></div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">Raw (Eff.) Span</div>
        <div class="metric-val">${m.rawSpanH.toFixed(1)}h${m.wedSqueeze ? ` <span class="metric-sub">(${m.effSpanH.toFixed(1)}h)</span>` : ''}</div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">Max Nonstop</div>
        <div class="metric-val">${m.maxRunH.toFixed(1)}h <span class="metric-sub">(${m.zeroTrans}×0m)</span></div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">Min Recovery</div>
        <div class="metric-val">${m.minTurnaroundH === null ? '37h+' : m.minTurnaroundH.toFixed(1) + 'h'}</div>
      </div>
      <div class="metric-box">
        <div class="metric-lbl">Online Buffer</div>
        <div class="metric-val">${m.minLecBuf === null ? 'Diff days' : m.minLecBuf + 'm'}</div>
      </div>
    </div>
  `;

  // Proportional Focus Calendar (9:00 AM – 9:00 PM = 720 mins, 72px/hr = 864px tall)
  const PX_PER_HR = 72;
  const BODY_H = (TOTAL_MINS / 60) * PX_PER_HR;
  const minToPx = min => ((min - START_MIN) / 60) * PX_PER_HR;

  let hourCells = '';
  for (let h = 9; h <= 20; h++) {
    const lbl = h === 12 ? '12:00 PM' : h > 12 ? `${h - 12}:00 PM` : `${h}:00 AM`;
    const lunchSub = h === 12 ? '<span class="cal-lunch-sub">LUNCH</span>' : '';
    hourCells += `<div class="cal-hour-cell" style="top:${minToPx(h * 60)}px; height:${PX_PER_HR}px"><span>${lbl}</span>${lunchSub}</div>`;
  }

  let hourLines = '';
  for (let mVal = START_MIN + 30; mVal < END_MIN; mVal += 30) {
    const isHalf = mVal % 60 !== 0;
    hourLines += `<div class="cal-hour-line ${isHalf ? 'is-half' : ''}" style="top:${minToPx(mVal)}px"></div>`;
  }

  const lunchBand = `<div class="lunch-band" style="top:${minToPx(LUNCH_START)}px; height:${minToPx(LUNCH_END) - minToPx(LUNCH_START)}px"></div>`;

  const dayCols = DAYS.map(day => {
    const campusEvs = m.byDay[day];
    const lecEvs = state.showLectures ? LECTURES.filter(l => l.day === day) : [];
    const allEvs = [...campusEvs, ...lecEvs].sort((a, b) => a.start - b.start);
    const hasCampus = campusEvs.length > 0;
    const isFree9to5 = m.freeWorkdays.includes(day);
    const dayHrs = campusEvs.reduce((acc, e) => acc + (e.end - e.start), 0) / 60;

    const workBand = (state.highlightWorkdays && isFree9to5)
      ? `<div class="workday-band" style="top:${minToPx(WORK_START)}px; height:${minToPx(WORK_END) - minToPx(WORK_START)}px"></div>`
      : '';

    const cardsHtml = allEvs.map(ev => {
      const top = minToPx(ev.start);
      const height = minToPx(ev.end) - top;
      return renderUtsCard(ev, top, height);
    }).join('');

    // Vertical dotted gap connectors + pills between consecutive visible events on the same day
    let gapsHtml = '';
    for (let i = 1; i < allEvs.length; i++) {
      const prev = allEvs[i - 1];
      const next = allEvs[i];
      const gapMins = next.start - prev.end;
      if (gapMins < 0) continue;

      if (gapMins === 0) {
        const y = minToPx(next.start);
        gapsHtml += `<div class="gap-pill gap-zero" style="top:${y}px">0m back-to-back</div>`;
      } else {
        const y1 = minToPx(prev.end);
        const y2 = minToPx(next.start);
        const midY = (y1 + y2) / 2;
        const isShort = gapMins <= 60;
        const pillCls = isShort ? 'gap-short' : 'gap-sand';
        const lineCls = isShort ? 'gap-line gap-line-short' : 'gap-line';
        gapsHtml += `<div class="${lineCls}" style="top:${y1}px; height:${Math.max(y2 - y1, 0)}px"></div>`;
        gapsHtml += `<div class="gap-pill ${pillCls}" style="top:${midY}px">${fmtGapLabel(gapMins)}</div>`;
      }
    }

    const headerSub = (state.highlightWorkdays && isFree9to5 && !hasCampus)
      ? '<span class="badge badge-work">Free 9–5</span>'
      : `<span class="cal-day-sub ${hasCampus ? 'is-campus' : ''}">${hasCampus ? `${dayHrs}h campus` : 'Off campus'}</span>`;

    return `
      <div class="cal-day-col">
        <div class="cal-day-head">
          <span class="cal-day-name ${!hasCampus ? 'is-off-accent' : ''}">${day}</span>
          ${headerSub}
        </div>
        <div class="cal-day-body" style="height:${BODY_H}px">
          ${workBand}
          ${hourLines}
          ${lunchBand}
          ${gapsHtml}
          ${cardsHtml}
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('focus-calendar').innerHTML = `
    <div class="cal-grid">
      <div class="cal-time-col">
        <div class="cal-corner"></div>
        <div class="cal-time-body" style="height:${BODY_H}px">${hourCells}</div>
      </div>
      ${dayCols}
    </div>
  `;

  document.getElementById('pros-cons-box').innerHTML = `
    <div>
      <h3 class="pros-heading">Why choose ${s.code}</h3>
      <ul class="bullet-list">${s.pros.map(p => `<li>${p}</li>`).join('')}</ul>
    </div>
    <div>
      <h3 class="cons-heading">Watch-outs</h3>
      <ul class="bullet-list">${s.cons.map(c => `<li>${c}</li>`).join('')}</ul>
    </div>
  `;
}

function renderCompareView() {
  const items = getFilteredSchedules();
  const grid = document.getElementById('compare-grid');
  const MINI_PX_HR = 15; // 12 hrs * 15 = 180px tall
  const MINI_H = (TOTAL_MINS / 60) * MINI_PX_HR;
  const miniPx = min => ((min - START_MIN) / 60) * MINI_PX_HR;

  let miniLabels = '';
  [9, 12, 15, 18, 20].forEach(h => {
    const lbl = h === 12 ? '12p' : h > 12 ? `${h - 12}p` : `${h}a`;
    miniLabels += `<div class="mini-time-lbl" style="top:${miniPx(h * 60) + 7}px">${lbl}</div>`;
  });

  let miniLines = '';
  [720, 900, 1080].forEach(mv => {
    miniLines += `<div class="cal-hour-line" style="top:${miniPx(mv)}px"></div>`;
  });

  const miniLunch = `<div class="lunch-band" style="top:${miniPx(LUNCH_START)}px; height:${miniPx(LUNCH_END) - miniPx(LUNCH_START)}px"></div>`;

  const groups = groupSchedulesByDays(items);
  grid.className = 'compare-groups';

  grid.innerHTML = groups.map(group => {
    const cardsHtml = group.entries.map(({ s, m }) => {
      const cols = DAYS.map(day => {
        const evs = m.byDay[day];
        const isWork = state.highlightWorkdays && m.freeWorkdays.includes(day);

        const workBand = isWork
          ? `<div class="workday-band" style="top:${miniPx(WORK_START)}px; height:${miniPx(WORK_END) - miniPx(WORK_START)}px"></div>`
          : '';

        const lecs = state.showLectures
          ? LECTURES.filter(l => l.day === day).map(l => {
              const t = miniPx(l.start);
              const h = Math.max(miniPx(l.end) - t - 1, 13);
              return `<div class="mini-block mini-block-lec uts-${l.subj}" style="top:${t}px; height:${h}px"><span class="mini-cam-dot"></span>${l.subj}</div>`;
            }).join('')
          : '';

        const blocks = evs.map(ev => {
          const t = miniPx(ev.start);
          const h = Math.max(miniPx(ev.end) - t - 1, 15);
          return `<div class="mini-block uts-${ev.subj}" style="top:${t}px; height:${h}px">${ev.subj} #${ev.cid}</div>`;
        }).join('');

        return `
          <div class="mini-day-col">
            <div class="mini-day-head ${isWork ? 'is-work' : ''}">${day}</div>
            <div class="mini-day-body" style="height:${MINI_H}px">
              ${workBand}
              ${miniLines}
              ${miniLunch}
              ${lecs}
              ${blocks}
            </div>
          </div>
        `;
      }).join('');

      return `
        <article class="mini-card ${s.topPick ? 'is-top-pick' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="Open ${s.title} in Focus View">
          <div class="mini-head">
            <div class="mini-title">${s.title}</div>
            <div class="detail-badges">
              ${s.topPick ? `<span class="badge badge-star">${s.tag}</span>` : (s.awBackup ? `<span class="badge badge-backup">${s.tag}</span>` : '')}
              <span class="badge ${s.safe ? 'badge-safe' : 'badge-cond'}">${s.safe ? 'Safe' : 'AIS 02'}</span>
            </div>
          </div>
          <div class="mini-stats">
            <span><strong>${m.daysCount}d</strong> (${m.campusDays.join('+')})</span>
            <span><strong>${m.freeWorkdays.length}</strong> free 9–5d (${m.freeWorkdays.join(', ')})</span>
            <span>Span <strong>${m.rawSpanH.toFixed(1)}h</strong>${m.wedSqueeze ? ` (${m.effSpanH.toFixed(1)}h eff)` : ''}</span>
            <span>Max run <strong>${m.maxRunH.toFixed(1)}h</strong></span>
          </div>
          <div class="mini-week">
            <div class="mini-time-col">
              <div class="mini-day-head"></div>
              <div class="cal-time-body" style="height:${MINI_H}px">${miniLabels}</div>
            </div>
            ${cols}
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="compare-group">
        <div class="compare-group-head ${group.cls}">
          <span>${group.label}</span>
          <span class="day-group-count">${group.entries.length} ${group.entries.length === 1 ? 'option' : 'options'}</span>
        </div>
        <div class="compare-grid">${cardsHtml}</div>
      </section>
    `;
  }).join('');

  grid.querySelectorAll('.mini-card').forEach(card => {
    const openFocus = () => {
      state.selectedId = card.dataset.id;
      setView('focus');
    };
    card.addEventListener('click', openFocus);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFocus();
      }
    });
  });
}

function setView(view) {
  state.view = view;
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.setAttribute('aria-selected', String(btn.dataset.view === view));
  });
  document.getElementById('focus-view').classList.toggle('hidden', view !== 'focus');
  document.getElementById('compare-view').classList.toggle('hidden', view !== 'compare');
  render();
}

function render() {
  if (state.view === 'focus') renderFocusView();
  else renderCompareView();
}

// Event bindings
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => setView(btn.dataset.view));
});

document.querySelectorAll('.pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.cat = btn.dataset.cat;
    document.querySelectorAll('.pill-btn').forEach(p => {
      p.dataset.active = String(p.dataset.cat === state.cat);
    });
    render();
  });
});

document.getElementById('toggle-lectures').addEventListener('change', e => {
  state.showLectures = e.target.checked;
  render();
});

document.getElementById('toggle-workdays').addEventListener('change', e => {
  state.highlightWorkdays = e.target.checked;
  render();
});

render();
