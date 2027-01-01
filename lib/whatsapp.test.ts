import { describe, expect, it } from "vitest";
import { formatQuoteMessage, limits, toQuoteRequest } from "@/lib/quote";
import { arabicText, minimalValues, sampleValues } from "@/lib/test-fixtures";
import { quoteWhatsappUrl, whatsappUrl } from "@/lib/whatsapp";

const decodedText = (url: string) => new URL(url).searchParams.get("text");

describe("whatsappUrl", () => {
  it("uses the business number, digits only, with the country code", () => {
    expect(whatsappUrl()).toBe("https://wa.me/917356723138");
  });

  it("strips non-digits from a custom number", () => {
    expect(whatsappUrl(undefined, "+91 73567-23138")).toBe(
      "https://wa.me/917356723138",
    );
  });

  it("percent-encodes spaces, line breaks, &, #, + and ?", () => {
    expect(whatsappUrl("Hi & hello?\nQty: 5 #1 +2")).toBe(
      "https://wa.me/917356723138?text=Hi%20%26%20hello%3F%0AQty%3A%205%20%231%20%2B2",
    );
  });

  it("survives emoji and Arabic, and a lone surrogate does not throw", () => {
    const text = `🍋 ${arabicText}`;
    expect(decodedText(whatsappUrl(text))).toBe(text);
    expect(() => whatsappUrl("bad \ud83c text")).not.toThrow();
    expect(decodedText(whatsappUrl("bad \ud83c text"))).toBe("bad \uFFFD text");
  });
});

describe("quoteWhatsappUrl", () => {
  it("round-trips the formatted message for one and several products", () => {
    for (const values of [minimalValues, sampleValues]) {
      const url = quoteWhatsappUrl(values);
      expect(new URL(url).host).toBe("wa.me");
      expect(decodedText(url)).toBe(formatQuoteMessage(toQuoteRequest(values)));
    }
  });

  it("round-trips Arabic, emoji and reserved characters in every field", () => {
    const values = {
      ...sampleValues,
      name: "محمد & Sons #1",
      company: "شركة + 🍋",
      message: `${arabicText}\nسطر ثاني 100% & more?`,
    };
    expect(decodedText(quoteWhatsappUrl(values))).toBe(
      formatQuoteMessage(toQuoteRequest(values)),
    );
  });

  it("keeps a maximum-length Arabic enquiry intact and within link limits", () => {
    const values = {
      ...sampleValues,
      message: "ز".repeat(limits.message),
      packing: "ب".repeat(limits.packing),
    };
    const url = quoteWhatsappUrl(values);
    expect(decodedText(url)).toBe(formatQuoteMessage(toQuoteRequest(values)));
    expect(url.length).toBeLessThan(16_000);
  });
});
