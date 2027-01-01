import { quoteCopy, quoteMessageCopy } from "@/content/pages";
import { getProduct, productName } from "@/content/products";
import { monthNames } from "@/lib/months";

const errorText = quoteCopy.errors;
const label = quoteMessageCopy;

export const quantityUnits = ["kg", "tonnes", "cartons", "containers"] as const;
export type QuantityUnit = (typeof quantityUnits)[number];

/** Product value for "a product that is not in the list". */
export const OTHER_PRODUCT = "other";

/**
 * Character limits. They keep the WhatsApp and email links short enough to
 * open reliably, including when the text is Arabic or contains emoji.
 */
export const limits = {
  name: 100,
  company: 120,
  location: 100,
  destination: 120,
  phone: 30,
  email: 120,
  quantity: 30,
  packing: 200,
  message: 1000,
  lines: 20,
} as const;

export type ProductLine = {
  /** A product slug, OTHER_PRODUCT, or "" when nothing is chosen yet. */
  product: string;
  quantity: string;
  unit: QuantityUnit;
};

export type QuoteFormValues = {
  lines: ProductLine[];
  packing: string;
  destination: string;
  location: string;
  /** yyyy-mm-dd, as given by <input type="date">. */
  requiredDate: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
};

export type TextField = Exclude<keyof QuoteFormValues, "lines">;

export type QuoteErrors = Partial<Record<TextField | "products", string>> & {
  /** Error per product row, by row index. */
  lines?: Record<number, string>;
};

export const emptyLine = (product = ""): ProductLine => ({
  product,
  quantity: "",
  unit: "kg",
});

/** Form values with the given products already in the list. */
export function initialQuoteValues(slugs: string[] = []): QuoteFormValues {
  const known = [...new Set(slugs)].filter((slug) => getProduct(slug));
  return {
    lines: known.length
      ? known.slice(0, limits.lines).map((slug) => emptyLine(slug))
      : [emptyLine()],
    packing: "",
    destination: "",
    location: quoteCopy.delivery.locationDefault,
    requiredDate: "",
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseDate(value: string): { y: number; m: number; d: number } | null {
  const match = DATE_RE.exec(value);
  if (!match) return null;
  const [y, m, d] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const valid =
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d;
  return valid ? { y, m, d } : null;
}

/**
 * Only the name, the destination, and at least one product or a message
 * are required. Returns an empty object when the values are valid.
 */
export function validateQuote(v: QuoteFormValues): QuoteErrors {
  const errors: QuoteErrors = {};
  const lineErrors: Record<number, string> = {};

  v.lines.forEach((line, i) => {
    if (line.quantity.length > limits.quantity) {
      lineErrors[i] = errorText.tooLong(limits.quantity);
    } else if (!line.product && line.quantity.trim()) {
      lineErrors[i] = errorText.quantityWithoutProduct;
    } else if (
      line.product &&
      line.product !== OTHER_PRODUCT &&
      !getProduct(line.product)
    ) {
      lineErrors[i] = errorText.unknownProduct;
    } else if (!(quantityUnits as readonly string[]).includes(line.unit)) {
      lineErrors[i] = errorText.unknownUnit;
    }
  });
  if (Object.keys(lineErrors).length) errors.lines = lineErrors;

  const chosen = v.lines.filter((line) => line.product);
  const message = v.message.trim();
  if (!chosen.length && !message) {
    errors.products = errorText.productsOrMessage;
  }

  if (!v.destination.trim()) {
    errors.destination = errorText.destination;
  }
  if (!v.name.trim()) errors.name = errorText.name;

  const email = v.email.trim();
  if (email && !EMAIL_RE.test(email)) {
    errors.email = errorText.email;
  }

  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (phone && (!PHONE_CHARS_RE.test(phone) || digits < 7 || digits > 15)) {
    errors.phone = errorText.phone;
  }

  if (v.requiredDate && !parseDate(v.requiredDate)) {
    errors.requiredDate = errorText.requiredDate;
  }

  if (chosen.some((line) => line.product === OTHER_PRODUCT) && !message) {
    errors.message = errorText.describeOther;
  }

  const textLimits: [TextField, number][] = [
    ["name", limits.name],
    ["company", limits.company],
    ["location", limits.location],
    ["destination", limits.destination],
    ["phone", limits.phone],
    ["email", limits.email],
    ["packing", limits.packing],
    ["message", limits.message],
  ];
  for (const [field, max] of textLimits) {
    if (v[field].length > max) errors[field] = errorText.tooLong(max);
  }

  return errors;
}

export const hasErrors = (errors: QuoteErrors) =>
  Object.entries(errors).some(([key, value]) =>
    key === "lines" ? Object.keys(value ?? {}).length > 0 : Boolean(value),
  );

/** A quote ready to put into words: product names resolved, blanks removed. */
export type QuoteRequest = {
  name: string;
  company?: string;
  location?: string;
  destination: string;
  phone?: string;
  email?: string;
  lines: { product: string; quantity?: string; unit?: string }[];
  packing?: string;
  requiredDate?: string;
  message?: string;
};

const clean = (value: string | undefined) =>
  (value ?? "").replace(/\r\n?/g, "\n").trim();

export function toQuoteRequest(v: QuoteFormValues): QuoteRequest {
  return {
    name: clean(v.name),
    company: clean(v.company),
    location: clean(v.location),
    destination: clean(v.destination),
    phone: clean(v.phone),
    email: clean(v.email),
    lines: v.lines
      .filter((line) => line.product)
      .map((line) => {
        const product = getProduct(line.product);
        return {
          product: product ? productName(product) : label.otherProduct,
          quantity: clean(line.quantity),
          unit: line.unit,
        };
      }),
    packing: clean(v.packing),
    requiredDate: clean(v.requiredDate),
    message: clean(v.message),
  };
}

/** "2027-02-15" becomes "15 February 2027". Other text is returned as typed. */
export function formatDate(value: string): string {
  const date = parseDate(value);
  return date ? `${date.d} ${monthNames[date.m - 1]} ${date.y}` : value;
}

/**
 * The plain-text message shared by WhatsApp, email and "Copy message".
 * Empty fields are left out; groups are separated by a blank line.
 */
export function formatQuoteMessage(q: QuoteRequest): string {
  const rows = (pairs: [string, string | undefined][]) =>
    pairs
      .filter(([, value]) => clean(value))
      .map(([label, value]) => `${label}: ${clean(value)}`);

  const products = q.lines.map((line, i) => {
    const quantity = clean(line.quantity);
    const amount = quantity
      ? ` – ${quantity} ${line.unit ?? ""}`.trimEnd()
      : "";
    return `${i + 1}. ${clean(line.product)}${amount}`;
  });

  const blocks: string[][] = [
    [label.heading],
    products.length ? [`${label.products}:`, ...products] : [],
    rows([
      [label.packing, q.packing],
      [label.destination, q.destination],
      [label.location, q.location],
      [label.requiredDate, q.requiredDate && formatDate(clean(q.requiredDate))],
    ]),
    rows([
      [label.name, q.name],
      [label.company, q.company],
      [label.phone, q.phone],
      [label.email, q.email],
    ]),
    clean(q.message) ? [`${label.message}:`, clean(q.message)] : [],
  ];

  return blocks
    .filter((block) => block.length)
    .map((block) => block.join("\n"))
    .join("\n\n");
}

/** Email subject: "Quote request – Fresh Ginger, Shallots +1 more – Company". */
export function quoteSubject(q: QuoteRequest): string {
  const names = q.lines.map((line) => line.product);
  const products = names.length
    ? names.slice(0, 2).join(", ") +
      (names.length > 2 ? ` ${label.moreProducts(names.length - 2)}` : "")
    : "";
  return [label.subject, products, clean(q.company) || clean(q.name)]
    .filter(Boolean)
    .join(" – ");
}
