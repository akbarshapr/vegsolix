import { site } from "@/content/site";
import {
  formatQuoteMessage,
  quoteSubject,
  toQuoteRequest,
  type QuoteFormValues,
} from "@/lib/quote";
import { encodeText } from "@/lib/text";

type MailtoOptions = { subject?: string; body?: string; to?: string };

/**
 * Builds a `mailto:` link. Values use encodeURIComponent (spaces as %20, not
 * "+") and CRLF line breaks, which mail apps handle most consistently.
 */
export function mailtoUrl({
  to = site.contact.email,
  subject,
  body,
}: MailtoOptions = {}): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeText(subject)}`);
  if (body) params.push(`body=${encodeText(body.replace(/\r?\n/g, "\r\n"))}`);
  return `mailto:${to}${params.length ? `?${params.join("&")}` : ""}`;
}

export function quoteMailtoUrl(values: QuoteFormValues): string {
  const request = toQuoteRequest(values);
  return mailtoUrl({
    subject: quoteSubject(request),
    body: formatQuoteMessage(request),
  });
}

/**
 * Gmail's web compose page with the fields filled in, for buyers who use
 * Gmail in the browser and have no email app set up (a `mailto:` link then
 * opens nothing). Gmail names the subject `su`. The format is not officially
 * documented but has been stable for years; the buyer must be signed in.
 */
export function gmailComposeUrl({
  to = site.contact.email,
  subject,
  body,
}: MailtoOptions = {}): string {
  const params = ["view=cm", "fs=1", `to=${encodeText(to)}`];
  if (subject) params.push(`su=${encodeText(subject)}`);
  if (body) params.push(`body=${encodeText(body.replace(/\r\n?/g, "\n"))}`);
  return `https://mail.google.com/mail/?${params.join("&")}`;
}

export function quoteGmailUrl(values: QuoteFormValues): string {
  const request = toQuoteRequest(values);
  return gmailComposeUrl({
    subject: quoteSubject(request),
    body: formatQuoteMessage(request),
  });
}
