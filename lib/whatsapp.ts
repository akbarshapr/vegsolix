import { site } from "@/content/site";
import {
  formatQuoteMessage,
  toQuoteRequest,
  type QuoteFormValues,
} from "@/lib/quote";
import { encodeText } from "@/lib/text";

/** Greeting used by the general WhatsApp buttons. */
export const whatsappGreeting = `Hello ${site.name}, I'd like to ask about your products.`;

/** `https://wa.me/<digits with country code>`, with an optional prefilled message. */
export function whatsappUrl(
  text?: string,
  number: string = site.contact.whatsappNumber,
): string {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeText(text)}` : base;
}

export function quoteWhatsappUrl(values: QuoteFormValues): string {
  return whatsappUrl(formatQuoteMessage(toQuoteRequest(values)));
}
