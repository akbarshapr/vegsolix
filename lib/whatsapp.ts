import { site } from "@/content/site";
import { formatQuoteMessage, type QuoteRequest } from "@/lib/quote";

/** `https://wa.me/<number>` with an optional prefilled message. */
export function whatsappUrl(
  text?: string,
  number: string = site.contact.whatsappNumber,
): string {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function quoteWhatsappUrl(q: QuoteRequest): string {
  return whatsappUrl(formatQuoteMessage(q));
}
