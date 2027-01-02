import { getProduct } from "@/content/products";
import {
  OTHER_PRODUCT,
  emptyLine,
  limits,
  quantityUnits,
  type ProductLine,
  type QuantityUnit,
  type QuoteFormValues,
  type TextField,
} from "@/lib/quote";

/**
 * The quote form's draft: what the buyer typed, and whether we are waiting
 * for them to say they sent the message. It lives in sessionStorage, so it
 * belongs to one browser tab, survives a reload (phones often reload a page
 * while WhatsApp or the email app is open) and is deleted when the tab
 * closes. It is never sent anywhere.
 */

/** How the buyer chose to send the message. */
export type SendChannel = "whatsapp" | "email" | "gmail" | "copy";

export const sendChannels: readonly SendChannel[] = [
  "whatsapp",
  "email",
  "gmail",
  "copy",
];

export type QuoteDraft = {
  values: QuoteFormValues;
  /** Set after a send button was used, until the buyer answers "Did you send it?". */
  pending: SendChannel | null;
};

const STORAGE_KEY = "vegsolix-quote-draft";
const VERSION = 1;

const textFields: TextField[] = [
  "packing",
  "destination",
  "location",
  "requiredDate",
  "name",
  "company",
  "phone",
  "email",
  "message",
];

const text = (value: unknown) => (typeof value === "string" ? value : "");

function parseLine(value: unknown): ProductLine | null {
  if (!value || typeof value !== "object") return null;
  const line = value as Record<string, unknown>;
  const unit = text(line.unit);
  return {
    product: text(line.product),
    quantity: text(line.quantity),
    unit: (quantityUnits as readonly string[]).includes(unit)
      ? (unit as QuantityUnit)
      : "kg",
  };
}

/** Reads a stored draft; anything unexpected gives null or safe defaults. */
export function parseDraft(raw: string | null): QuoteDraft | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const draft = data as Record<string, unknown>;
  if (draft.v !== VERSION || !draft.values || typeof draft.values !== "object")
    return null;
  const stored = draft.values as Record<string, unknown>;

  const lines = (Array.isArray(stored.lines) ? stored.lines : [])
    .map(parseLine)
    .filter((line): line is ProductLine => line !== null)
    .slice(0, limits.lines);
  const values = {
    lines: lines.length ? lines : [emptyLine()],
  } as QuoteFormValues;
  for (const field of textFields) values[field] = text(stored[field]);

  const pending = sendChannels.find((channel) => channel === draft.pending);
  return { values, pending: pending ?? null };
}

/**
 * Brings a draft in step with the enquiry list: rows for products taken off
 * the list elsewhere are dropped, products added since get a row, and rows
 * still on the list keep their quantity and unit.
 */
export function mergeDraft(
  values: QuoteFormValues,
  slugs: string[],
): QuoteFormValues {
  const wanted = new Set(slugs.filter((slug) => getProduct(slug)));
  const kept = values.lines.filter(
    (line) =>
      !line.product ||
      line.product === OTHER_PRODUCT ||
      wanted.has(line.product),
  );
  const present = new Set(kept.map((line) => line.product));
  const added = [...wanted]
    .filter((slug) => !present.has(slug))
    .map((slug) => emptyLine(slug));
  // A blank row is only a placeholder; drop it when real products arrive.
  const rows = added.length
    ? kept.filter((line) => line.product || line.quantity.trim())
    : kept;
  const lines = [...rows, ...added].slice(0, limits.lines);
  return { ...values, lines: lines.length ? lines : [emptyLine()] };
}

export function readDraft(): QuoteDraft | null {
  try {
    return parseDraft(window.sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeDraft({ values, pending }: QuoteDraft): void {
  const lines = values.lines.map(({ product, quantity, unit }) => ({
    product,
    quantity,
    unit,
  }));
  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: VERSION, values: { ...values, lines }, pending }),
    );
  } catch {
    // Storage blocked or full: the form still works, it just isn't kept.
  }
}

export function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}
