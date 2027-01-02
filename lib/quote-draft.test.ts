import { describe, expect, it } from "vitest";
import { OTHER_PRODUCT, emptyLine, initialQuoteValues } from "@/lib/quote";
import { mergeDraft, parseDraft } from "@/lib/quote-draft";
import { sampleValues } from "@/lib/test-fixtures";

const stored = (data: unknown) => JSON.stringify(data);

describe("parseDraft", () => {
  it("reads back a saved draft and its pending channel", () => {
    const draft = parseDraft(
      stored({ v: 1, values: sampleValues, pending: "whatsapp" }),
    );
    expect(draft).toEqual({ values: sampleValues, pending: "whatsapp" });
  });

  it("returns null for missing, broken or old drafts", () => {
    expect(parseDraft(null)).toBeNull();
    expect(parseDraft("{not json")).toBeNull();
    expect(parseDraft(stored([1, 2]))).toBeNull();
    expect(parseDraft(stored({ v: 0, values: sampleValues }))).toBeNull();
    expect(parseDraft(stored({ v: 1 }))).toBeNull();
  });

  it("replaces values of the wrong type with safe defaults", () => {
    const draft = parseDraft(
      stored({
        v: 1,
        values: {
          name: 42,
          lines: [
            { product: "shallots", quantity: 5, unit: "boxes" },
            "junk",
            null,
          ],
        },
        pending: "fax",
      }),
    );
    expect(draft?.values.name).toBe("");
    expect(draft?.values.destination).toBe("");
    expect(draft?.values.lines).toEqual([
      { product: "shallots", quantity: "", unit: "kg" },
    ]);
    expect(draft?.pending).toBeNull();
  });

  it("keeps at least one row and no more than the row limit", () => {
    const none = parseDraft(stored({ v: 1, values: { lines: [] } }));
    expect(none?.values.lines).toEqual([emptyLine()]);
    const many = parseDraft(
      stored({ v: 1, values: { lines: Array(30).fill(emptyLine()) } }),
    );
    expect(many?.values.lines).toHaveLength(20);
  });
});

describe("mergeDraft", () => {
  it("keeps rows still on the enquiry list with their quantities", () => {
    const merged = mergeDraft(sampleValues, ["fresh-ginger", "shallots"]);
    expect(merged.lines).toEqual(sampleValues.lines);
  });

  it("drops rows taken off the list and adds new products", () => {
    const merged = mergeDraft(sampleValues, ["shallots", "coconut"]);
    expect(merged.lines).toEqual([
      { product: "shallots", quantity: "2", unit: "tonnes" },
      emptyLine("coconut"),
    ]);
  });

  it("keeps 'Other product' rows, and replaces a blank row with new products", () => {
    const values = {
      ...initialQuoteValues(),
      lines: [emptyLine(), { ...emptyLine(OTHER_PRODUCT), quantity: "3" }],
    };
    expect(mergeDraft(values, ["coconut"]).lines).toEqual([
      { ...emptyLine(OTHER_PRODUCT), quantity: "3" },
      emptyLine("coconut"),
    ]);
  });

  it("ignores unknown slugs and leaves one blank row when nothing is left", () => {
    const merged = mergeDraft(sampleValues, ["not-a-product"]);
    expect(merged.lines).toEqual([emptyLine()]);
    expect(merged.name).toBe(sampleValues.name);
  });
});
