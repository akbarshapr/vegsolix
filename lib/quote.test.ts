import { describe, expect, it } from "vitest";
import {
  emptyQuoteForm,
  formatQuoteMessage,
  validateQuote,
  type QuoteFormValues,
} from "@/lib/quote";
import { sampleQuote } from "@/lib/test-fixtures";

describe("formatQuoteMessage", () => {
  it("lists required fields on separate lines", () => {
    const msg = formatQuoteMessage(sampleQuote);
    expect(msg.split("\n")).toEqual([
      "Quote request for VEGSOLIX EXPORTS LLP",
      "",
      "Company: Example Trading LLC",
      "Contact person: A. Buyer",
      "Email: buyer@example.com",
      "Phone/WhatsApp: +971 50 000 0000",
      "Country: United Arab Emirates",
      "Product: Tapioca",
      "Quantity: 500 kg",
      "Destination port/city: Jebel Ali, Dubai",
    ]);
  });

  it("omits empty and whitespace-only optional fields", () => {
    const msg = formatQuoteMessage({
      ...sampleQuote,
      packingPreference: "  ",
      requiredDate: "",
      notes: undefined,
    });
    expect(msg).not.toMatch(/Packing preference|Required date|Notes/);
    expect(msg.endsWith("\n")).toBe(false);
  });

  it("includes optional fields and a notes block when given", () => {
    const msg = formatQuoteMessage({
      ...sampleQuote,
      packingPreference: "10 kg cartons",
      requiredDate: "2026-12-01",
      notes: "Line one\nLine two",
    });
    expect(msg).toContain("Packing preference: 10 kg cartons");
    expect(msg).toContain("Required date: 2026-12-01");
    expect(msg.endsWith("\n\nNotes:\nLine one\nLine two")).toBe(true);
  });

  it("trims surrounding whitespace from values", () => {
    expect(
      formatQuoteMessage({ ...sampleQuote, product: "  Ginger  " }),
    ).toContain("Product: Ginger\n");
  });
});

describe("validateQuote", () => {
  const valid: QuoteFormValues = {
    ...emptyQuoteForm,
    ...sampleQuote,
    product: "tapioca",
  };

  it("accepts a complete form", () => {
    expect(validateQuote(valid)).toEqual({});
  });

  it("flags every empty required field and no optional ones", () => {
    expect(Object.keys(validateQuote(emptyQuoteForm)).sort()).toEqual(
      [
        "companyName",
        "contactPerson",
        "country",
        "destination",
        "email",
        "phone",
        "product",
        "quantity",
      ].sort(),
    );
  });

  it("treats whitespace-only as empty", () => {
    expect(validateQuote({ ...valid, companyName: "   " })).toHaveProperty(
      "companyName",
    );
  });

  it("rejects malformed email and phone", () => {
    const errors = validateQuote({ ...valid, email: "buyer@", phone: "12ab" });
    expect(errors).toHaveProperty("email");
    expect(errors).toHaveProperty("phone");
  });

  it("accepts international phone formats", () => {
    for (const phone of [
      "+971 50 123 4567",
      "+91-73567-23138",
      "(04) 123 4567",
    ]) {
      expect(validateQuote({ ...valid, phone })).not.toHaveProperty("phone");
    }
  });

  it("rejects an unknown quantity unit", () => {
    expect(validateQuote({ ...valid, quantityUnit: "boxes" })).toHaveProperty(
      "quantityUnit",
    );
  });
});
