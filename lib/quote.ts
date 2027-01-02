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
  /** Product error per row (shown on the product select), by row index. */
  lines?: Record<number, string>;
  /** Quantity error per row (shown on the quantity field), by row index. */
  quantities?: Record<number, string>;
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
/** Starts with a minus sign or dash: a negative amount. */
const NEGATIVE_RE = /^[-−–]/;
/** Zero in Western, Arabic-Indic and Persian digits. */
const ZERO_RE = /[0٠۰]/g;

/**
 * A quantity is free text ("500", "2–3", "1,000", "approx. 20", "٥٠٠"), but
 * when given it must contain a number above zero and must not be negative.
 */
function quantityError(quantity: string): string | undefined {
  if (quantity.length > limits.quantity)
    return errorText.tooLong(limits.quantity);
  const value = quantity.trim();
  if (!value) return undefined;
  const hasNonZeroDigit = /\p{Nd}/u.test(value.replace(ZERO_RE, ""));
  if (NEGATIVE_RE.test(value) || !hasNonZeroDigit) return errorText.quantity;
  return undefined;
}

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

/** The date in the buyer's own time zone as yyyy-mm-dd, like <input type="date">. */
export function localDate(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Only the name, the destination, and at least one product or a message
 * are required. Returns an empty object when the values are valid.
 * With `today` (yyyy-mm-dd), a required date before it is an error.
 */
export function validateQuote(v: QuoteFormValues, today?: string): QuoteErrors {
  const errors: QuoteErrors = {};
  const lineErrors: Record<number, string> = {};
  const quantityErrors: Record<number, string> = {};

  v.lines.forEach((line, i) => {
    const quantity = quantityError(line.quantity);
    if (quantity) quantityErrors[i] = quantity;

    if (!line.product && line.quantity.trim()) {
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
  if (Object.keys(quantityErrors).length) errors.quantities = quantityErrors;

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
  } else if (v.requiredDate && today && v.requiredDate < today) {
    // Both are yyyy-mm-dd, so comparing the text compares the dates.
    errors.requiredDate = errorText.requiredDatePast;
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

/** Number of messages: one per field, plus one per row error. */
export const countErrors = (errors: QuoteErrors) =>
  Object.values(errors).reduce<number>(
    (n, value) =>
      n +
      (typeof value === "object" ? Object.keys(value).length : value ? 1 : 0),
    0,
  );

export const hasErrors = (errors: QuoteErrors) => countErrors(errors) > 0;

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
