import { describe, expect, it } from "vitest";
import {
  OTHER_PRODUCT,
  countErrors,
  formatDate,
  formatQuoteMessage,
  hasErrors,
  initialQuoteValues,
  limits,
  localDate,
  quoteSubject,
  toQuoteRequest,
  validateQuote,
} from "@/lib/quote";
import { arabicText, minimalValues, sampleValues } from "@/lib/test-fixtures";

const messageFor = (v: Parameters<typeof toQuoteRequest>[0]) =>
  formatQuoteMessage(toQuoteRequest(v));

describe("initialQuoteValues", () => {
  it("defaults the country to the UAE and starts with one empty row", () => {
    const v = initialQuoteValues();
    expect(v.location).toBe("United Arab Emirates");
    expect(v.lines).toEqual([{ product: "", quantity: "", unit: "kg" }]);
  });

  it("prefills known products once each and ignores unknown slugs", () => {
    const v = initialQuoteValues(["shallots", "nope", "shallots", "coconut"]);
    expect(v.lines.map((l) => l.product)).toEqual(["shallots", "coconut"]);
  });
});

describe("formatQuoteMessage", () => {
  it("formats one product with only the required fields", () => {
    expect(messageFor(minimalValues).split("\n")).toEqual([
      "Quote request for VEGSOLIX EXPORTS LLP",
      "",
      "Products:",
      "1. Coconut",
      "",
      "Destination: Dubai",
      "",
      "Name: A. Buyer",
    ]);
  });

  it("lists several products with quantities, and all filled fields", () => {
    expect(messageFor(sampleValues).split("\n")).toEqual([
      "Quote request for VEGSOLIX EXPORTS LLP",
      "",
      "Products:",
      "1. Fresh Ginger – 500 kg",
      "2. Shallots – 2 tonnes",
      "",
      "Packing: 10 kg cartons",
      "Destination: Jebel Ali",
      "Country/city: United Arab Emirates",
      "Required by: 15 February 2027",
      "",
      "Name: A. Buyer",
      "Company: Example Trading LLC",
      "Phone: +971 50 000 0000",
      "Email: buyer@example.com",
      "",
      "Message:",
      "Please include grade details.",
    ]);
  });

  it("leaves out empty and whitespace-only fields", () => {
    const msg = messageFor({
      ...minimalValues,
      company: "   ",
      packing: "",
      message: "\n  ",
    });
    expect(msg).not.toMatch(/Company|Packing|Message|Phone|Email|Required/);
    expect(msg.endsWith("\n")).toBe(false);
  });

  it("uses the display name with the other name, and labels 'other'", () => {
    const msg = messageFor({
      ...minimalValues,
      lines: [
        { product: "ladies-finger", quantity: "", unit: "kg" },
        { product: OTHER_PRODUCT, quantity: "1", unit: "containers" },
      ],
      message: "Also pineapples",
    });
    expect(msg).toContain("1. Ladies Finger (Okra)\n");
    expect(msg).toContain("2. Other product (see message) – 1 containers\n");
  });

  it("keeps line breaks, special characters, emoji and Arabic intact", () => {
    const text = `Line 1\r\nLine 2 & #3 + 50% 🍋\n${arabicText}`;
    const msg = messageFor({ ...minimalValues, message: text });
    expect(
      msg.endsWith(`Message:\nLine 1\nLine 2 & #3 + 50% 🍋\n${arabicText}`),
    ).toBe(true);
  });

  it("skips rows without a product", () => {
    const msg = messageFor({
      ...minimalValues,
      lines: [
        ...minimalValues.lines,
        { product: "", quantity: "", unit: "kg" },
      ],
    });
    expect(msg).toContain("Products:\n1. Coconut\n\n");
  });
});

describe("formatDate", () => {
  it("writes dates out in full and leaves other text alone", () => {
    expect(formatDate("2027-12-01")).toBe("1 December 2027");
    expect(formatDate("2027-02-30")).toBe("2027-02-30");
    expect(formatDate("next month")).toBe("next month");
  });
});

describe("quoteSubject", () => {
  it("names up to two products and the company", () => {
    expect(quoteSubject(toQuoteRequest(sampleValues))).toBe(
      "Quote request – Fresh Ginger, Shallots – Example Trading LLC",
    );
  });

  it("counts extra products and falls back to the buyer's name", () => {
    const subject = quoteSubject(
      toQuoteRequest({
        ...minimalValues,
        lines: ["coconut", "shallots", "drumsticks"].map((product) => ({
          product,
          quantity: "",
          unit: "kg" as const,
        })),
      }),
    );
    expect(subject).toBe(
      "Quote request – Coconut, Shallots +1 more – A. Buyer",
    );
  });
});

describe("validateQuote", () => {
  it("accepts a complete form and a minimal one", () => {
    expect(validateQuote(sampleValues)).toEqual({});
    expect(validateQuote(minimalValues)).toEqual({});
  });

  it("requires only the name, the destination and a product or message", () => {
    const errors = validateQuote(initialQuoteValues());
    expect(Object.keys(errors).sort()).toEqual(
      ["destination", "name", "products"].sort(),
    );
    expect(hasErrors(errors)).toBe(true);
  });

  it("accepts a message instead of a product", () => {
    const errors = validateQuote({
      ...initialQuoteValues(),
      name: "A",
      destination: "Sharjah",
      message: "Do you have pineapples?",
    });
    expect(errors).toEqual({});
  });

  it("treats whitespace-only as empty", () => {
    expect(validateQuote({ ...minimalValues, name: "   " })).toHaveProperty(
      "name",
    );
  });

  it("asks for a description when 'other product' is chosen", () => {
    const errors = validateQuote({
      ...minimalValues,
      lines: [{ product: OTHER_PRODUCT, quantity: "", unit: "kg" }],
    });
    expect(errors).toHaveProperty("message");
  });

  it("flags a quantity without a product, and unknown products", () => {
    const errors = validateQuote({
      ...minimalValues,
      lines: [
        { product: "coconut", quantity: "", unit: "kg" },
        { product: "", quantity: "40", unit: "kg" },
        { product: "pineapple", quantity: "", unit: "kg" },
      ],
    });
    expect(Object.keys(errors.lines ?? {})).toEqual(["1", "2"]);
  });

  it("accepts blank and positive quantities, in any digits", () => {
    for (const quantity of [
      "",
      "500",
      "2–3",
      "1,000",
      "0.5",
      "approx. 20",
      "١٠",
      "٥٠٠",
    ]) {
      const errors = validateQuote({
        ...minimalValues,
        lines: [{ product: "coconut", quantity, unit: "kg" }],
      });
      expect(errors, quantity).toEqual({});
    }
  });

  it("flags zero, negative and non-numeric quantities on the quantity field", () => {
    for (const quantity of ["0", "0.0", "٠", "-5", "−5", "– 5", "abc", "-"]) {
      const errors = validateQuote({
        ...minimalValues,
        lines: [
          { product: "coconut", quantity: "10", unit: "kg" },
          { product: "shallots", quantity, unit: "kg" },
        ],
      });
      expect(Object.keys(errors.quantities ?? {}), quantity).toEqual(["1"]);
      expect(errors.lines, quantity).toBeUndefined();
    }
  });

  it("counts one error per field and per row", () => {
    const errors = validateQuote({
      ...minimalValues,
      name: "",
      lines: [
        { product: "", quantity: "-1", unit: "kg" },
        { product: "coconut", quantity: "0", unit: "kg" },
      ],
    });
    // name; row 1 needs a product; rows 1 and 2 have bad quantities
    expect(countErrors(errors)).toBe(4);
    expect(hasErrors(errors)).toBe(true);
    expect(countErrors({ name: undefined, lines: {} })).toBe(0);
  });

  it("checks optional phone and email only when given", () => {
    expect(validateQuote({ ...minimalValues, phone: "", email: "" })).toEqual(
      {},
    );
    const errors = validateQuote({
      ...minimalValues,
      email: "buyer@",
      phone: "12ab",
    });
    expect(errors).toHaveProperty("email");
    expect(errors).toHaveProperty("phone");
    for (const phone of [
      "+971 50 123 4567",
      "+91-73567-23138",
      "(04) 123 4567",
    ]) {
      expect(validateQuote({ ...minimalValues, phone })).not.toHaveProperty(
        "phone",
      );
    }
  });

  it("rejects text over the limits, including very long messages", () => {
    const errors = validateQuote({
      ...minimalValues,
      message: "x".repeat(limits.message + 1),
      name: "n".repeat(limits.name + 1),
    });
    expect(errors.message).toMatch(/1,000 characters/);
    expect(errors).toHaveProperty("name");
    expect(
      validateQuote({ ...minimalValues, message: "x".repeat(limits.message) }),
    ).toEqual({});
  });

  it("rejects an impossible date", () => {
    expect(
      validateQuote({ ...minimalValues, requiredDate: "2027-02-30" }),
    ).toHaveProperty("requiredDate");
  });

  it("rejects a date before today, when today is given", () => {
    const values = { ...minimalValues, requiredDate: "2027-01-01" };
    expect(validateQuote(values, "2027-01-02").requiredDate).toBe(
      "Choose today or a later date.",
    );
    expect(validateQuote(values, "2027-01-01")).toEqual({});
    expect(validateQuote(values)).toEqual({});
  });
});

describe("localDate", () => {
  it("formats the local date as yyyy-mm-dd", () => {
    expect(localDate(new Date(2027, 0, 2, 23, 30))).toBe("2027-01-02");
    expect(localDate(new Date(2027, 10, 9))).toBe("2027-11-09");
  });
});
