import { describe, expect, it } from "vitest";
import {
  gmailComposeUrl,
  mailtoUrl,
  quoteGmailUrl,
  quoteMailtoUrl,
} from "@/lib/mailto";
import { formatQuoteMessage, toQuoteRequest } from "@/lib/quote";
import { arabicText, sampleValues } from "@/lib/test-fixtures";

const param = (url: string, name: string) => {
  const match = new RegExp(`[?&]${name}=([^&]*)`).exec(url);
  return match ? decodeURIComponent(match[1]) : null;
};

describe("mailtoUrl", () => {
  it("defaults to the business email with no params", () => {
    expect(mailtoUrl()).toBe("mailto:vegsolixexports@gmail.com");
  });

  it("encodes spaces as %20, not +", () => {
    expect(mailtoUrl({ subject: "Quote request" })).toBe(
      "mailto:vegsolixexports@gmail.com?subject=Quote%20request",
    );
  });

  it("converts line breaks to encoded CRLF", () => {
    expect(mailtoUrl({ body: "a\nb\r\nc" })).toBe(
      "mailto:vegsolixexports@gmail.com?body=a%0D%0Ab%0D%0Ac",
    );
  });

  it("encodes &, ?, # and + so they cannot break the link", () => {
    expect(mailtoUrl({ subject: "A&B?", body: "x=1&y=2 #3 +4" })).toBe(
      "mailto:vegsolixexports@gmail.com?subject=A%26B%3F&body=x%3D1%26y%3D2%20%233%20%2B4",
    );
  });
});

describe("quoteMailtoUrl", () => {
  it("builds the subject from the products and company", () => {
    expect(param(quoteMailtoUrl(sampleValues), "subject")).toBe(
      "Quote request – Fresh Ginger, Shallots – Example Trading LLC",
    );
  });

  it("uses the same message as WhatsApp, with CRLF line breaks", () => {
    const body = param(quoteMailtoUrl(sampleValues), "body");
    expect(body).toBe(
      formatQuoteMessage(toQuoteRequest(sampleValues)).replace(/\n/g, "\r\n"),
    );
  });

  it("round-trips Arabic and emoji", () => {
    const values = { ...sampleValues, message: `${arabicText} 🍋 & #1` };
    expect(param(quoteMailtoUrl(values), "body")).toContain(
      `${arabicText} 🍋 & #1`,
    );
  });
});

describe("gmailComposeUrl", () => {
  it("opens Gmail's compose page addressed to the business", () => {
    expect(gmailComposeUrl()).toBe(
      "https://mail.google.com/mail/?view=cm&fs=1&to=vegsolixexports%40gmail.com",
    );
  });

  it("puts the subject in su and encodes line breaks and symbols", () => {
    expect(gmailComposeUrl({ subject: "A&B", body: "x #1\r\ny +2" })).toBe(
      "https://mail.google.com/mail/?view=cm&fs=1&to=vegsolixexports%40gmail.com&su=A%26B&body=x%20%231%0Ay%20%2B2",
    );
  });
});

describe("quoteGmailUrl", () => {
  it("carries the same subject and message as the email link", () => {
    const gmail = quoteGmailUrl(sampleValues);
    const mail = quoteMailtoUrl(sampleValues);
    expect(param(gmail, "su")).toBe(param(mail, "subject"));
    expect(param(gmail, "body")).toBe(
      formatQuoteMessage(toQuoteRequest(sampleValues)),
    );
  });
});
