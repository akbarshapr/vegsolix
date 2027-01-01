import { describe, expect, it } from "vitest";
import { formatRange, monthsInRange } from "@/lib/months";

describe("monthsInRange", () => {
  it("wraps ranges that cross the new year", () => {
    expect(monthsInRange({ from: 11, to: 3 })).toEqual([11, 12, 1, 2, 3]);
    expect(monthsInRange({ from: 12, to: 3 })).toEqual([12, 1, 2, 3]);
    expect(monthsInRange({ from: 11, to: 2 })).toEqual([11, 12, 1, 2]);
  });

  it("handles ranges within one year", () => {
    expect(monthsInRange({ from: 2, to: 5 })).toEqual([2, 3, 4, 5]);
    expect(monthsInRange({ from: 3, to: 6 })).toEqual([3, 4, 5, 6]);
  });

  it("handles a single month and never returns more than twelve", () => {
    expect(monthsInRange({ from: 7, to: 7 })).toEqual([7]);
    expect(monthsInRange({ from: 1, to: 12 })).toHaveLength(12);
  });
});

describe("formatRange", () => {
  it("writes the catalogue form", () => {
    expect(formatRange({ from: 11, to: 3 })).toBe("Nov–Mar");
  });
});
