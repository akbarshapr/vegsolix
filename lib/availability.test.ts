import { describe, expect, it } from "vitest";
import { availabilityText, monthStates } from "@/lib/availability";

describe("availabilityText", () => {
  it("uses the catalogue wording", () => {
    expect(availabilityText({ kind: "year-round" })).toBe("Year-round");
    expect(
      availabilityText({ kind: "year-round", peak: { from: 12, to: 3 } }),
    ).toBe("Year-round, peak Dec–Mar");
    expect(
      availabilityText({ kind: "seasonal", window: { from: 11, to: 3 } }),
    ).toBe("Seasonal, approx. Nov–Mar");
    expect(availabilityText({ kind: "ask" })).toBe(
      "Seasonal; ask for current list",
    );
  });
});

describe("monthStates", () => {
  it("marks a window that crosses the new year (Nov–Mar)", () => {
    expect(
      monthStates({ kind: "seasonal", window: { from: 11, to: 3 } }),
    ).toEqual([
      "available",
      "available",
      "available",
      "none",
      "none",
      "none",
      "none",
      "none",
      "none",
      "none",
      "available",
      "available",
    ]);
  });

  it("marks peak months on top of year-round availability", () => {
    const states = monthStates({
      kind: "year-round",
      peak: { from: 12, to: 3 },
    });
    expect(states?.filter((s) => s === "peak")).toHaveLength(4);
    expect(states?.[11]).toBe("peak");
    expect(states?.[3]).toBe("available");
  });

  it("returns null when buyers ask for the current list", () => {
    expect(monthStates({ kind: "ask" })).toBeNull();
  });

  it("returns null for year-round products with no peak", () => {
    expect(monthStates({ kind: "year-round" })).toBeNull();
  });
});
