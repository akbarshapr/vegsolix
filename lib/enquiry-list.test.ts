import { describe, expect, it } from "vitest";
import { parseEnquiry } from "@/lib/enquiry-list";

describe("parseEnquiry", () => {
  it("keeps known product slugs once, in order", () => {
    expect(
      parseEnquiry(JSON.stringify(["shallots", "coconut", "shallots"])),
    ).toEqual(["shallots", "coconut"]);
  });

  it("drops unknown slugs and non-strings", () => {
    expect(parseEnquiry(JSON.stringify(["pineapple", 3, "coconut"]))).toEqual([
      "coconut",
    ]);
  });

  it("returns an empty list for missing or broken data", () => {
    expect(parseEnquiry(null)).toEqual([]);
    expect(parseEnquiry("not json")).toEqual([]);
    expect(parseEnquiry(JSON.stringify({ a: 1 }))).toEqual([]);
  });
});
