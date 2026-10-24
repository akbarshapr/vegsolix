import { describe, expect, it } from "vitest";
import { mailtoUrl, quoteMailtoUrl } from "@/lib/mailto";
import { sampleQuote } from "@/lib/test-fixtures";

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

  it("encodes & and ? so they cannot break the query string", () => {
    expect(mailtoUrl({ subject: "A&B?", body: "x=1&y=2" })).toBe(
      "mailto:vegsolixexports@gmail.com?subject=A%26B%3F&body=x%3D1%26y%3D2",
    );
  });
});

describe("quoteMailtoUrl", () => {
  it("builds subject from product and company", () => {
    const url = quoteMailtoUrl(sampleQuote);
    expect(url).toContain(
      "subject=Quote%20request%20%E2%80%93%20Tapioca%20%E2%80%93%20Example%20Trading%20LLC",
    );
    expect(decodeURIComponent(url.split("body=")[1])).toContain(
      "Product: Tapioca\r\n",
    );
  });

  it("leaves empty optional fields out of the body", () => {
    const body = decodeURIComponent(
      quoteMailtoUrl(sampleQuote).split("body=")[1],
    );
    expect(body).not.toMatch(/Packing preference|Required date|Notes/);
  });
});
