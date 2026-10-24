import { site } from "@/content/site";
import { formatQuoteMessage, type QuoteRequest } from "@/lib/quote";

type MailtoOptions = { subject?: string; body?: string; to?: string };

/**
 * Builds a `mailto:` link. Uses encodeURIComponent (spaces → %20, not "+")
 * and CRLF line breaks, which mail clients handle most consistently.
 */
export function mailtoUrl({
  to = site.contact.email,
  subject,
  body,
}: MailtoOptions = {}): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body)
    params.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`);
  return `mailto:${to}${params.length ? `?${params.join("&")}` : ""}`;
}

export function quoteMailtoUrl(q: QuoteRequest): string {
  const product = q.product.trim();
  const company = q.companyName.trim();
  return mailtoUrl({
    subject: ["Quote request", product, company].filter(Boolean).join(" – "),
    body: formatQuoteMessage(q),
  });
}
