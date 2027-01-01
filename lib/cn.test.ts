import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn", () => {
  it("joins truthy classes and drops falsy ones", () => {
    expect(cn("a", false, undefined, "b", { c: true, d: false })).toBe("a b c");
  });

  it("lets later Tailwind utilities win", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("treats custom token radii as conflicting", () => {
    expect(cn("rounded-card", "rounded-control")).toBe("rounded-control");
    expect(cn("rounded-panel", "rounded-pill")).toBe("rounded-pill");
  });

  it("keeps colour and font-size utilities separate", () => {
    expect(cn("text-link", "text-lg")).toBe("text-link text-lg");
  });
});
