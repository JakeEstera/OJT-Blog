// One object per week, listed in order: Week 1 is shown at the top.
//
// hours / days: estimated at 8 hours per day from the date range. Edit them to match your real DTR.
// summary / tasks / learnings: placeholders — replace with what you actually did.
//
// Pictures: real photos live in /public/images/weeks/week-<n>/1.jpg, 2.jpg, ...
// `photoCounts` says how many each week has. A week with no photos yet (count 0)
// falls back to `placeholders(n)` (public/images/week<n>-1.svg ... week<n>-3.svg).
const photoCounts = { 1: 9, 2: 16, 3: 5, 4: 5, 5: 13, 6: 4, 7: 7, 8: 0, 9: 3, 10: 0, 11: 2, 12: 0, 13: 0, 14: 0, 15: 0, 16: 0 }

const photos = (n, dateRange) =>
  Array.from({ length: photoCounts[n] ?? 0 }, (_, i) => ({
    src: `/images/weeks/week-${n}/${i + 1}.jpg`,
    alt: `Week ${n} photo ${i + 1}`,
    title: `Week ${n}`,
    subtitle: dateRange,
  }))

const placeholders = (n) => [
  { src: `/images/week${n}-1.svg`, alt: `Week ${n} photo 1`, title: 'At the office', subtitle: `Week ${n} · placeholder` },
  { src: `/images/week${n}-2.svg`, alt: `Week ${n} photo 2`, title: 'Working on tasks', subtitle: `Week ${n} · placeholder` },
  { src: `/images/week${n}-3.svg`, alt: `Week ${n} photo 3`, title: 'With the team', subtitle: `Week ${n} · placeholder` },
]

const placeholderText = (n) => ({
  summary: `Add a short summary of what you did in Week ${n}.`,
  tasks: ['Task 1', 'Task 2', 'Task 3'],
  learnings: `Write what you learned in Week ${n}.`,
})

const weeks = [
  { week: 1, dateRange: 'August 24 – 28, 2026', days: 5, hours: 40 },
  { week: 2, dateRange: 'September 1 – 5, 2026', days: 5, hours: 40 },
  { week: 3, dateRange: 'September 7 – 11, 2026', days: 5, hours: 40 },
  { week: 4, dateRange: 'September 14 – 18, 2026', days: 5, hours: 40 },
  { week: 5, dateRange: 'September 21 – 26, 2026', days: 6, hours: 48 },
  { week: 6, dateRange: 'September 28 – October 1, 2026', days: 4, hours: 32 },
  { week: 7, dateRange: 'October 5 – 8, 2026', days: 4, hours: 32 },
  { week: 8, dateRange: 'October 12 – 17, 2026', days: 6, hours: 48 },
  { week: 9, dateRange: 'October 19 – 23, 2026', days: 5, hours: 40 },
  { week: 10, dateRange: 'October 26 – 29, 2026', days: 4, hours: 32 },
  { week: 11, dateRange: 'November 3 – 6, 2026', days: 4, hours: 32 },
  { week: 12, dateRange: 'November 9 – 13, 2026', days: 5, hours: 40 },
  { week: 13, dateRange: 'November 16 – 20, 2026', days: 5, hours: 40 },
  { week: 14, dateRange: 'November 23 – 27, 2026', days: 5, hours: 40 },
  { week: 15, dateRange: 'December 2 – 4, 2026', days: 3, hours: 24 },
  { week: 16, dateRange: 'December 9 – 13, 2026', days: 5, hours: 40 },
].map((w) => ({ ...placeholderText(w.week), images: photoCounts[w.week] ? photos(w.week, w.dateRange) : placeholders(w.week), ...w }))

export default [...weeks].sort((a, b) => a.week - b.week)
