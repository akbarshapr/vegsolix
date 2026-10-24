"use client";

import { CircleCheck, Mail, MessageCircle } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, controlClasses, fieldA11y } from "@/components/ui/Field";
import { quoteCopy } from "@/content/pages";
import {
  categoryLabels,
  getProduct,
  productsByCategory,
  type ProductCategory,
} from "@/content/products";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { quoteMailtoUrl } from "@/lib/mailto";
import {
  emptyQuoteForm,
  quantityUnits,
  validateQuote,
  type QuantityUnit,
  type QuoteErrors,
  type QuoteFormValues,
  type QuoteRequest,
} from "@/lib/quote";
import { quoteWhatsappUrl } from "@/lib/whatsapp";

const OTHER_PRODUCT = "other";
const categories: ProductCategory[] = ["vegetable", "fruit"];

// Order in which invalid fields receive focus.
const fieldOrder: (keyof QuoteFormValues)[] = [
  "companyName",
  "contactPerson",
  "email",
  "phone",
  "country",
  "product",
  "quantity",
  "quantityUnit",
  "destination",
];

function toRequest(values: QuoteFormValues): QuoteRequest {
  const product =
    values.product === OTHER_PRODUCT
      ? "Other / several products (see notes)"
      : (getProduct(values.product)?.name ?? values.product);
  return {
    ...values,
    product,
    quantityUnit: values.quantityUnit as QuantityUnit,
  };
}

type Sent = { channel: "whatsapp" | "email"; url: string };

export function QuoteForm({
  initialProduct = "",
}: {
  initialProduct?: string;
}) {
  const [values, setValues] = useState<QuoteFormValues>({
    ...emptyQuoteForm,
    product: getProduct(initialProduct) ? initialProduct : "",
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as keyof QuoteFormValues;
    setValues((v) => ({ ...v, [name]: e.target.value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  /** Validates; on failure shows errors and focuses the first invalid field. */
  const check = () => {
    const found = validateQuote(values);
    setErrors(found);
    const first = fieldOrder.find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return false;
    }
    return true;
  };

  const showSent = (next: Sent) => {
    setSent(next);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const sendWhatsapp = (e: FormEvent) => {
    e.preventDefault();
    if (!check()) return;
    const url = quoteWhatsappUrl(toRequest(values));
    window.open(url, "_blank", "noopener,noreferrer");
    showSent({ channel: "whatsapp", url });
  };

  const sendEmail = () => {
    if (!check()) return;
    const url = quoteMailtoUrl(toRequest(values));
    window.location.href = url;
    showSent({ channel: "email", url });
  };

  if (sent) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-fade-up py-10 text-center focus:outline-none"
      >
        <CircleCheck
          aria-hidden="true"
          className="mx-auto size-12 text-primary"
        />
        <h2 className="mt-4 text-2xl font-bold">{quoteCopy.success.title}</h2>
        <p className="mt-2 text-lg">{quoteCopy.success.body}</p>
        <p className="mt-4 text-muted">
          {sent.channel === "whatsapp"
            ? "WhatsApp didn't open?"
            : "Your email app didn't open?"}{" "}
          <a
            href={sent.url}
            {...(sent.channel === "whatsapp"
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {sent.channel === "whatsapp" ? "Open WhatsApp" : "Open email"}
          </a>
          {sent.channel === "whatsapp" ? (
            <> or message us at {site.contact.phoneDisplay}.</>
          ) : (
            <> or write to {site.contact.email}.</>
          )}
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setValues(emptyQuoteForm);
            setSent(null);
          }}
        >
          {quoteCopy.success.again}
        </Button>
      </div>
    );
  }

  const a11y = (
    id: keyof QuoteFormValues,
    opts: { hint?: string; required?: boolean } = {},
  ) => fieldA11y(id, { ...opts, error: errors[id] });
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={sendWhatsapp}
      className="space-y-8"
      aria-describedby="quote-required-note"
    >
      <p id="quote-required-note" className="text-muted">
        Fields marked <span className="text-error">*</span> are required.
      </p>

      {errorCount > 0 && (
        <p
          role="alert"
          className="animate-fade-up rounded-control border border-error/30 bg-error/5 p-4 font-semibold text-error"
        >
          Please check {errorCount === 1 ? "1 field" : `${errorCount} fields`}{" "}
          below.
        </p>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-heading text-xl font-bold text-heading">
          Your details
        </legend>
        <Field
          id="companyName"
          label="Company name"
          required
          error={errors.companyName}
        >
          <input
            {...a11y("companyName", { required: true })}
            value={values.companyName}
            onChange={onChange}
            autoComplete="organization"
            className={controlClasses}
          />
        </Field>
        <Field
          id="contactPerson"
          label="Contact person"
          required
          error={errors.contactPerson}
        >
          <input
            {...a11y("contactPerson", { required: true })}
            value={values.contactPerson}
            onChange={onChange}
            autoComplete="name"
            className={controlClasses}
          />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input
            {...a11y("email", { required: true })}
            type="email"
            value={values.email}
            onChange={onChange}
            autoComplete="email"
            className={controlClasses}
          />
        </Field>
        <Field
          id="phone"
          label="Phone / WhatsApp"
          required
          hint="Include country code."
          error={errors.phone}
        >
          <input
            {...a11y("phone", {
              required: true,
              hint: "Include country code.",
            })}
            type="tel"
            value={values.phone}
            onChange={onChange}
            autoComplete="tel"
            className={controlClasses}
          />
        </Field>
        <Field id="country" label="Country" required error={errors.country}>
          <input
            {...a11y("country", { required: true })}
            value={values.country}
            onChange={onChange}
            autoComplete="country-name"
            className={controlClasses}
          />
        </Field>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-heading text-xl font-bold text-heading">
          Your requirement
        </legend>
        <div className="sm:col-span-2">
          <Field id="product" label="Product" required error={errors.product}>
            <select
              {...a11y("product", { required: true })}
              value={values.product}
              onChange={onChange}
              className={controlClasses}
            >
              <option value="">Select a product</option>
              {categories.map((category) => (
                <optgroup key={category} label={categoryLabels[category]}>
                  {productsByCategory(category).map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER_PRODUCT}>
                Other / several products (add details in notes)
              </option>
            </select>
          </Field>
        </div>

        <Field
          id="quantity"
          label="Quantity"
          required
          error={errors.quantity ?? errors.quantityUnit}
        >
          <div className="flex gap-2">
            <input
              {...a11y("quantity", { required: true })}
              inputMode="decimal"
              value={values.quantity}
              onChange={onChange}
              className={cn(controlClasses, "min-w-0 flex-1")}
            />
            <label htmlFor="quantityUnit" className="sr-only">
              Unit
            </label>
            <select
              {...a11y("quantityUnit")}
              value={values.quantityUnit}
              onChange={onChange}
              className={cn(controlClasses, "w-auto")}
            >
              {quantityUnits.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </Field>

        <Field
          id="destination"
          label="Destination port / city"
          required
          error={errors.destination}
        >
          <input
            {...a11y("destination", { required: true })}
            value={values.destination}
            onChange={onChange}
            className={controlClasses}
          />
        </Field>

        <Field
          id="packingPreference"
          label="Packing preference"
          hint={site.packingNote + "."}
        >
          <input
            {...a11y("packingPreference", { hint: site.packingNote })}
            value={values.packingPreference}
            onChange={onChange}
            className={controlClasses}
          />
        </Field>

        <Field id="requiredDate" label="Required date">
          <input
            {...a11y("requiredDate")}
            type="date"
            value={values.requiredDate}
            onChange={onChange}
            className={controlClasses}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            id="notes"
            label="Notes"
            hint="Grade, size, other products or anything else we should know."
          >
            <textarea
              {...a11y("notes", {
                hint: "Grade, size, other products or anything else we should know.",
              })}
              rows={4}
              value={values.notes}
              onChange={onChange}
              className={controlClasses}
            />
          </Field>
        </div>
      </fieldset>

      <div className="border-t border-border pt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" size="lg" arrow>
            <MessageCircle aria-hidden="true" className="size-5" />
            {quoteCopy.submitWhatsapp}
          </Button>
          <Button variant="outline" size="lg" onClick={sendEmail}>
            <Mail aria-hidden="true" className="size-5" />
            {quoteCopy.submitEmail}
          </Button>
        </div>
        <p className="mt-3 text-sm text-muted">{quoteCopy.formNote}</p>
      </div>
    </form>
  );
}
