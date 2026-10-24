import { describe, expect, it } from "vitest";
import { formatQuoteMessage } from "@/lib/quote";
import { sampleQuote } from "@/lib/test-fixtures";
import { quoteWhatsappUrl, whatsappUrl } from "@/lib/whatsapp";

describe("whatsappUrl", () => {
  it("uses the business number without a message", () => {
    expect(whatsappUrl()).toBe("https://wa.me/917356723138");
  });

  it("strips non-digits from a custom number", () => {
    expect(whatsappUrl(undefined, "+91 73567-23138")).toBe(
      "https://wa.me/917356723138",
    );
  });

  it("percent-encodes spaces, line breaks and reserved characters", () => {
    const url = whatsappUrl("Hi & hello?\nQty: 5 #1");
    expect(url).toBe(
      "https://wa.me/917356723138?text=Hi%20%26%20hello%3F%0AQty%3A%205%20%231",
    );
  });

  it("encodes non-ASCII text", () => {
    expect(whatsappUrl("Kerala – UAE")).toContain("Kerala%20%E2%80%93%20UAE");
  });
});

describe("quoteWhatsappUrl", () => {
  it("round-trips the formatted quote message", () => {
    const url = new URL(
      quoteWhatsappUrl({ ...sampleQuote, notes: "Line 1\nLine 2" }),
    );
    expect(url.host).toBe("wa.me");
    expect(url.searchParams.get("text")).toBe(
      formatQuoteMessage({ ...sampleQuote, notes: "Line 1\nLine 2" }),
    );
  });
});
