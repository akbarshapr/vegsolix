/** Month helpers for the indicative availability windows in the catalogue. */

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type MonthRange = { from: Month; to: Month };

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const monthShort = (m: Month) => monthNames[m - 1].slice(0, 3);

/**
 * Months covered by a range, in calendar order of the season. Ranges that
 * cross the new year wrap: Nov–Mar gives [11, 12, 1, 2, 3].
 */
export function monthsInRange({ from, to }: MonthRange): Month[] {
  const months: Month[] = [];
  let m: number = from;
  for (let i = 0; i < 12; i++) {
    months.push(m as Month);
    if (m === to) break;
    m = m === 12 ? 1 : m + 1;
  }
  return months;
}

/** "Nov–Mar", as in the catalogue. */
export function formatRange({ from, to }: MonthRange): string {
  return `${monthShort(from)}–${monthShort(to)}`;
}
