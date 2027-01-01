import type { Availability } from "@/content/products";
import { formatRange, monthsInRange, type Month } from "@/lib/months";

/** Catalogue wording, e.g. "Year-round, peak Dec–Mar" or "Seasonal, approx. Nov–Mar". */
export function availabilityText(a: Availability): string {
  switch (a.kind) {
    case "year-round":
      return a.peak ? `Year-round, peak ${formatRange(a.peak)}` : "Year-round";
    case "seasonal":
      return `Seasonal, approx. ${formatRange(a.window)}`;
    case "ask":
      return "Seasonal; ask for current list";
  }
}

export type MonthState = "none" | "available" | "peak";

/**
 * State of each month, January first. Null when no month differs from the
 * others (plain year-round) or the months are not listed ("ask").
 */
export function monthStates(a: Availability): MonthState[] | null {
  if (a.kind === "ask" || (a.kind === "year-round" && !a.peak)) return null;
  const states: MonthState[] = Array.from({ length: 12 }, () =>
    a.kind === "year-round" ? "available" : "none",
  );
  const mark = (months: Month[], state: MonthState) => {
    for (const m of months) states[m - 1] = state;
  };
  if (a.kind === "year-round" && a.peak) mark(monthsInRange(a.peak), "peak");
  if (a.kind === "seasonal") mark(monthsInRange(a.window), "available");
  return states;
}
