import { describe, expect, it } from "vitest";
import { encodeText, wellFormed } from "@/lib/text";

describe("wellFormed", () => {
  it("keeps emoji and replaces unpaired surrogates", () => {
    expect(wellFormed("ok 🍋")).toBe("ok 🍋");
    expect(wellFormed("a\ud83cb")).toBe("a\uFFFDb");
    expect(wellFormed("a\udf4bb")).toBe("a\uFFFDb");
  });
});

describe("encodeText", () => {
  it("uses %20 for spaces and encodes reserved characters", () => {
    expect(encodeText("a b&c#d+e")).toBe("a%20b%26c%23d%2Be");
  });
});
