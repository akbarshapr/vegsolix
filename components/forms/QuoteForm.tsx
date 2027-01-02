"use client";

import { Copy, Mail, MessageCircle, Plus, Trash2 } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { buttonClasses } from "@/components/ui/Button";
import {
  Field,
  FieldError,
  controlClasses,
  fieldA11y,
} from "@/components/ui/Field";
import { common, quoteCopy } from "@/content/pages";
import {
  categories,
  getProduct,
  productName,
  productsInCategory,
} from "@/content/products";
import { cn } from "@/lib/cn";
import { writeEnquiry } from "@/lib/enquiry-list";
import { quoteMailtoUrl } from "@/lib/mailto";
import {
  OTHER_PRODUCT,
  countErrors,
  emptyLine,
  formatQuoteMessage,
  hasErrors,
  initialQuoteValues,
  limits,
  quantityUnits,
  toQuoteRequest,
  validateQuote,
  type ProductLine,
  type QuantityUnit,
  type QuoteErrors,
  type QuoteFormValues,
  type TextField,
} from "@/lib/quote";
import { quoteWhatsappUrl } from "@/lib/whatsapp";

type Line = ProductLine & { key: number };
type FormState = Omit<QuoteFormValues, "lines"> & { lines: Line[] };
type Status = "whatsapp" | "email" | "copied" | "copyFailed" | null;

const copy = quoteCopy;
const ADD_BUTTON_ID = "add-product";

/** Text fields in the order they appear, for moving focus to the first error. */
const fieldOrder: TextField[] = [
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

function withKeys(values: QuoteFormValues): FormState {
  return {
    ...values,
    lines: values.lines.map((line, i) => ({ ...line, key: i })),
  };
}

/**
 * Quote request form. It never sends anything itself: the buttons open
 * WhatsApp or the buyer's email app with the message filled in, or copy it.
 * Everything typed is kept, whatever the buyer does next.
 */
export function QuoteForm({
  initialProducts = [],
  syncEnquiry = false,
}: {
  initialProducts?: string[];
  /** Keep the enquiry list in step with the chosen products. */
  syncEnquiry?: boolean;
}) {
  const [values, setValues] = useState<FormState>(() =>
    withKeys(initialQuoteValues(initialProducts)),
  );
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const nextKey = useRef(values.lines.length);
  const pendingFocus = useRef<string | null>(null);
  const whatsappRef = useRef<HTMLAnchorElement>(null);

  const message = formatQuoteMessage(toQuoteRequest(values));
  const waHref = quoteWhatsappUrl(values);
  const mailHref = quoteMailtoUrl(values);

  // Products chosen here stay in the enquiry list for the Products page.
  const chosenSlugs = values.lines
    .map((line) => line.product)
    .filter((slug) => getProduct(slug))
    .join(",");
  useEffect(() => {
    if (syncEnquiry) writeEnquiry(chosenSlugs ? chosenSlugs.split(",") : []);
  }, [syncEnquiry, chosenSlugs]);

  // Move focus after rows are added or removed.
  useEffect(() => {
    if (!pendingFocus.current) return;
    document.getElementById(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  }, [values.lines]);

  const edited = () => setStatus(null);

  const setField = (field: TextField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({
      ...e,
      [field]: undefined,
      ...(field === "message" ? { products: undefined } : {}),
    }));
    edited();
  };

  const setLine = (index: number, patch: Partial<ProductLine>) => {
    setValues((v) => ({
      ...v,
      lines: v.lines.map((line, i) =>
        i === index ? { ...line, ...patch } : line,
      ),
    }));
    setErrors((e) => {
      const lines = { ...e.lines };
      const quantities = { ...e.quantities };
      delete lines[index];
      delete quantities[index];
      return {
        ...e,
        lines,
        quantities,
        products: undefined,
        message: undefined,
      };
    });
    edited();
  };

  const addLine = () => {
    const key = nextKey.current++;
    pendingFocus.current = `product-${key}`;
    setValues((v) => ({ ...v, lines: [...v.lines, { ...emptyLine(), key }] }));
    edited();
  };

  const removeLine = (index: number) => {
    const remaining = values.lines.filter((_, i) => i !== index);
    if (remaining.length === 0) {
      const key = nextKey.current++;
      pendingFocus.current = `product-${key}`;
      setValues((v) => ({ ...v, lines: [{ ...emptyLine(), key }] }));
    } else {
      const next = remaining[Math.min(index, remaining.length - 1)];
      pendingFocus.current =
        index < remaining.length ? `product-${next.key}` : ADD_BUTTON_ID;
      setValues((v) => ({ ...v, lines: remaining }));
    }
    setErrors({});
    edited();
  };

  /** Validates; on failure shows the errors and focuses the first one. */
  const check = (): boolean => {
    const found = validateQuote(values);
    setErrors(found);
    if (!hasErrors(found)) return true;
    const productError = (i: number) =>
      Boolean(found.lines?.[i] || (i === 0 && found.products));
    const lineIndex = values.lines.findIndex(
      (_, i) => productError(i) || found.quantities?.[i],
    );
    const line = values.lines[lineIndex];
    const firstId = line
      ? `${productError(lineIndex) ? "product" : "quantity"}-${line.key}`
      : fieldOrder.find((field) => found[field]);
    if (firstId) document.getElementById(firstId)?.focus();
    return false;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (check()) whatsappRef.current?.focus();
  };

  const onCopy = async () => {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
      setPreviewOpen(true);
    }
  };

  const a11y = (
    id: TextField,
    opts: { hint?: boolean; required?: boolean } = {},
  ) => fieldA11y(id, { ...opts, error: errors[id] });

  const text = (
    field: TextField,
    extra: { hint?: boolean; required?: boolean; autoComplete?: string } = {},
  ) => ({
    ...a11y(field, extra),
    value: values[field],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setField(field, e.target.value),
    maxLength: field === "requiredDate" ? undefined : limits[field],
    autoComplete: extra.autoComplete,
    dir: "auto" as const,
    className: controlClasses,
  });

  const chosenElsewhere = (index: number) =>
    new Set(
      values.lines
        .filter((line, i) => i !== index && line.product !== OTHER_PRODUCT)
        .map((line) => line.product),
    );

  const errorCount = countErrors(errors);
  const legendClass =
    "font-heading text-xl font-medium tracking-tight text-heading";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={copy.formLabel}
      className="space-y-10"
    >
      <p className="text-muted">{copy.requiredNote}</p>

      {/* Products */}
      <fieldset aria-describedby="products-hint products-error">
        <legend className={legendClass}>{copy.products.legend}</legend>
        <p id="products-hint" className="mt-1 text-sm text-muted">
          {copy.products.hint}
        </p>
        {errors.products && (
          <FieldError id="products-error">{errors.products}</FieldError>
        )}

        <ol className="mt-4 space-y-3">
          {values.lines.map((line, i) => {
            const n = i + 1;
            const productId = `product-${line.key}`;
            const lineError = errors.lines?.[i];
            const errorId = `line-${line.key}-error`;
            const quantityError = errors.quantities?.[i];
            const quantityErrorId = `quantity-${line.key}-error`;
            const taken = chosenElsewhere(i);
            const invalid = Boolean(lineError || (i === 0 && errors.products));
            return (
              <li key={line.key} className="rounded-card bg-subtle p-4">
                <div className="grid grid-cols-[1fr_auto] gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto_auto] sm:items-end">
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor={productId}
                      className="mb-1.5 block font-medium"
                    >
                      {copy.products.rowLabel(n)}
                    </label>
                    <select
                      id={productId}
                      value={line.product}
                      onChange={(e) => setLine(i, { product: e.target.value })}
                      aria-invalid={invalid || undefined}
                      aria-describedby={
                        [
                          lineError && errorId,
                          i === 0 && errors.products && "products-error",
                        ]
                          .filter(Boolean)
                          .join(" ") || undefined
                      }
                      className={controlClasses}
                    >
                      <option value="">{copy.products.placeholder}</option>
                      {categories.map((category) => (
                        <optgroup key={category.id} label={category.label}>
                          {productsInCategory(category.id).map((p) => (
                            <option
                              key={p.slug}
                              value={p.slug}
                              disabled={taken.has(p.slug)}
                            >
                              {productName(p)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value={OTHER_PRODUCT}>
                        {copy.products.other}
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-wrap items-end gap-2 sm:contents">
                    <div className="min-w-0 grow basis-20">
                      <label
                        htmlFor={`quantity-${line.key}`}
                        className="mb-1.5 block font-medium"
                      >
                        {copy.products.quantity}
                        <span className="sr-only">
                          {" "}
                          {copy.products.rowLabel(n)}
                        </span>
                        <span className="font-normal text-muted">
                          {common.optional}
                        </span>
                      </label>
                      <input
                        id={`quantity-${line.key}`}
                        value={line.quantity}
                        onChange={(e) =>
                          setLine(i, { quantity: e.target.value })
                        }
                        maxLength={limits.quantity}
                        aria-invalid={quantityError ? true : undefined}
                        aria-describedby={
                          quantityError ? quantityErrorId : undefined
                        }
                        dir="auto"
                        className={controlClasses}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`unit-${line.key}`}
                        className="mb-1.5 block font-medium"
                      >
                        {copy.products.unit}
                        <span className="sr-only">
                          {" "}
                          {copy.products.rowLabel(n)}
                        </span>
                      </label>
                      <select
                        id={`unit-${line.key}`}
                        value={line.unit}
                        onChange={(e) =>
                          setLine(i, { unit: e.target.value as QuantityUnit })
                        }
                        className={cn(controlClasses, "w-auto")}
                      >
                        {quantityUnits.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeLine(i)}
                    className="col-start-2 row-start-2 inline-flex size-12 items-center justify-center self-end rounded-pill border border-border-strong bg-surface text-muted hover:border-error hover:text-error sm:col-start-auto sm:row-start-auto"
                  >
                    <Trash2 aria-hidden="true" className="size-5" />
                    <span className="sr-only">{copy.products.remove(n)}</span>
                  </button>
                </div>
                {lineError && <FieldError id={errorId}>{lineError}</FieldError>}
                {quantityError && (
                  <FieldError id={quantityErrorId}>{quantityError}</FieldError>
                )}
              </li>
            );
          })}
        </ol>

        {values.lines.length < limits.lines && (
          <button
            id={ADD_BUTTON_ID}
            type="button"
            onClick={addLine}
            className={buttonClasses({
              variant: "secondary",
              className: "mt-3",
            })}
          >
            <Plus aria-hidden="true" className="size-5" />
            {copy.products.add}
          </button>
        )}

        <Field
          id="packing"
          label={copy.products.packing}
          hint={copy.products.packingHint}
          error={errors.packing}
          className="mt-6"
        >
          <input {...text("packing", { hint: true })} />
        </Field>
      </fieldset>

      {/* Delivery */}
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className={cn(legendClass, "mb-4")}>
          {copy.delivery.legend}
        </legend>
        <Field
          id="destination"
          label={copy.delivery.destination}
          hint={copy.delivery.destinationHint}
          required
          error={errors.destination}
          className="sm:col-span-2"
        >
          <input {...text("destination", { hint: true, required: true })} />
        </Field>
        <Field
          id="location"
          label={copy.delivery.location}
          error={errors.location}
        >
          <input {...text("location", { autoComplete: "country-name" })} />
        </Field>
        <Field
          id="requiredDate"
          label={copy.delivery.requiredDate}
          error={errors.requiredDate}
        >
          <input
            {...a11y("requiredDate")}
            type="date"
            value={values.requiredDate}
            onChange={(e) => setField("requiredDate", e.target.value)}
            className={controlClasses}
          />
        </Field>
      </fieldset>

      {/* Your details */}
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className={cn(legendClass, "mb-4")}>
          {copy.details.legend}
        </legend>
        <Field id="name" label={copy.details.name} required error={errors.name}>
          <input {...text("name", { required: true, autoComplete: "name" })} />
        </Field>
        <Field id="company" label={copy.details.company} error={errors.company}>
          <input {...text("company", { autoComplete: "organization" })} />
        </Field>
        <Field
          id="phone"
          label={copy.details.phone}
          hint={copy.details.phoneHint}
          error={errors.phone}
        >
          <input
            {...text("phone", { hint: true, autoComplete: "tel" })}
            type="tel"
            dir="ltr"
          />
        </Field>
        <Field id="email" label={copy.details.email} error={errors.email}>
          <input
            {...text("email", { autoComplete: "email" })}
            type="email"
            dir="ltr"
          />
        </Field>
      </fieldset>

      {/* Message */}
      <div>
        <Field
          id="message"
          label={copy.message.label}
          hint={copy.message.hint}
          error={errors.message}
          showOptional={false}
        >
          <textarea
            {...text("message", { hint: true })}
            aria-describedby={[
              "message-hint",
              "message-count",
              errors.message && "message-error",
            ]
              .filter(Boolean)
              .join(" ")}
            rows={5}
          />
        </Field>
        <p id="message-count" className="mt-1.5 text-right text-sm text-muted">
          {copy.message.counter(values.message.length, limits.message)}
        </p>
      </div>

      {/* Send */}
      <div className="border-t border-border pt-6">
        {errorCount > 0 && (
          <p
            role="alert"
            className="mb-5 rounded-control border border-error bg-surface p-4 font-medium text-error"
          >
            {copy.errorSummary(errorCount)}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            ref={whatsappRef}
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!check()) e.preventDefault();
              else setStatus("whatsapp");
            }}
            className={buttonClasses({ size: "lg" })}
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            {copy.send.whatsapp}
            <span className="sr-only">{common.newTab}</span>
          </a>
          <a
            href={mailHref}
            onClick={(e) => {
              if (!check()) e.preventDefault();
              else setStatus("email");
            }}
            className={buttonClasses({ size: "lg", variant: "secondary" })}
          >
            <Mail aria-hidden="true" className="size-5" />
            {copy.send.email}
          </a>
          <button
            type="button"
            onClick={onCopy}
            className={buttonClasses({ size: "lg", variant: "secondary" })}
          >
            <Copy aria-hidden="true" className="size-5" />
            {copy.send.copy}
          </button>
        </div>
        <p className="mt-3 text-sm text-muted">{copy.send.note}</p>

        <div role="status">
          {status && (
            <div className="mt-4 rounded-card bg-subtle p-4">
              <p className="font-medium">{copy.status[status]}</p>
              {(status === "whatsapp" || status === "email") && (
                <p className="mt-1 text-muted">{copy.status.fallback}</p>
              )}
            </div>
          )}
        </div>

        <details
          open={previewOpen}
          onToggle={(e) => setPreviewOpen(e.currentTarget.open)}
          className="mt-4"
        >
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-link underline underline-offset-4">
            {copy.preview}
          </summary>
          <label htmlFor="message-preview" className="sr-only">
            {copy.previewLabel}
          </label>
          <textarea
            id="message-preview"
            readOnly
            value={message}
            rows={12}
            dir="auto"
            className={cn(controlClasses, "mt-2 font-sans text-sm")}
          />
        </details>
      </div>
    </form>
  );
}
