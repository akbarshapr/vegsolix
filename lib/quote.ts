import { site } from "@/content/site";

export const quantityUnits = ["kg", "tonnes", "cartons", "containers"] as const;
export type QuantityUnit = (typeof quantityUnits)[number];

export type QuoteRequest = {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  quantity: string;
  quantityUnit: QuantityUnit;
  destination: string;
  packingPreference?: string;
  requiredDate?: string;
  notes?: string;
};

const clean = (value: string | undefined) => value?.trim() ?? "";

/**
 * Plain-text quote request shared by the WhatsApp and email channels.
 * Empty optional fields are left out rather than sent as blank lines.
 */
export function formatQuoteMessage(q: QuoteRequest): string {
  const quantity = [clean(q.quantity), q.quantityUnit]
    .filter(Boolean)
    .join(" ");
  const rows: [label: string, value: string][] = [
    ["Company", clean(q.companyName)],
    ["Contact person", clean(q.contactPerson)],
    ["Email", clean(q.email)],
    ["Phone/WhatsApp", clean(q.phone)],
    ["Country", clean(q.country)],
    ["Product", clean(q.product)],
    ["Quantity", clean(q.quantity) ? quantity : ""],
    ["Destination port/city", clean(q.destination)],
    ["Packing preference", clean(q.packingPreference)],
    ["Required date", clean(q.requiredDate)],
  ];

  const lines = [
    `Quote request for ${site.name}`,
    "",
    ...rows
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`),
  ];

  const notes = clean(q.notes);
  if (notes) lines.push("", "Notes:", notes);

  return lines.join("\n");
}

/** Raw form values (all strings, product as a slug or "other"). */
export type QuoteFormValues = Omit<Required<QuoteRequest>, "quantityUnit"> & {
  quantityUnit: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteFormValues, string>>;

export const emptyQuoteForm: QuoteFormValues = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  country: "",
  product: "",
  quantity: "",
  quantityUnit: "kg",
  destination: "",
  packingPreference: "",
  requiredDate: "",
  notes: "",
};

const requiredMessages: Partial<Record<keyof QuoteFormValues, string>> = {
  companyName: "Enter your company name.",
  contactPerson: "Enter the name of the contact person.",
  email: "Enter your email address.",
  phone: "Enter a phone or WhatsApp number.",
  country: "Enter your country.",
  product: "Select a product.",
  quantity: "Enter the quantity you need.",
  destination: "Enter the destination port or city.",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^\+?[\d\s()-]+$/;

/** Returns an error message per invalid field; empty object when valid. */
export function validateQuote(values: QuoteFormValues): QuoteErrors {
  const errors: QuoteErrors = {};

  for (const [field, message] of Object.entries(requiredMessages) as [
    keyof QuoteFormValues,
    string,
  ][]) {
    if (!values[field].trim()) errors[field] = message;
  }

  const email = values.email.trim();
  if (email && !EMAIL_RE.test(email))
    errors.email = "Enter an email address like name@company.com.";

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (phone && (!PHONE_CHARS_RE.test(phone) || digits < 7 || digits > 15)) {
    errors.phone =
      "Enter a phone number with country code, like +971 50 123 4567.";
  }

  if (!(quantityUnits as readonly string[]).includes(values.quantityUnit)) {
    errors.quantityUnit = "Select a unit.";
  }

  return errors;
}
