"use client";

import { Copy, ExternalLink, Mail, Plus, Trash2 } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import {
  FormSection,
  StepNumber,
  formCardClasses,
  formTitleClasses,
} from "@/components/forms/FormSection";
import { QuoteThanks, THANKS_TITLE_ID } from "@/components/forms/QuoteThanks";
import {
  SEND_CHECK_TITLE_ID,
  SendCheck,
  type CopyItem,
} from "@/components/forms/SendCheck";
import { buttonClasses } from "@/components/ui/Button";
import {
  Field,
  FieldError,
  controlClasses,
  fieldA11y,
} from "@/components/ui/Field";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { common, quoteCopy } from "@/content/pages";
import {
  categories,
  getProduct,
  productName,
  productsInCategory,
} from "@/content/products";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { writeEnquiry } from "@/lib/enquiry-list";
import { quoteGmailUrl, quoteMailtoUrl } from "@/lib/mailto";
import {
  OTHER_PRODUCT,
  countErrors,
  emptyLine,
  formatQuoteMessage,
  hasErrors,
  initialQuoteValues,
  limits,
  localDate,
  quantityUnits,
  toQuoteRequest,
  validateQuote,
  type ProductLine,
  type QuantityUnit,
  type QuoteErrors,
  type QuoteFormValues,
  type TextField,
} from "@/lib/quote";
import {
  clearDraft,
  mergeDraft,
  readDraft,
  writeDraft,
  type SendChannel,
} from "@/lib/quote-draft";
import { quoteWhatsappUrl } from "@/lib/whatsapp";

type Line = ProductLine & { key: number };
type FormState = Omit<QuoteFormValues, "lines"> & { lines: Line[] };
/** editing → check ("Did you send it?") after a send button → done after "Yes". */
type Phase =
  { step: "editing" } | { step: "check" | "done"; channel: SendChannel };
type Note = "copyFailed" | "copyAddressFailed" | null;

const copy = quoteCopy;
const ADD_BUTTON_ID = "add-product";

/** The button each channel starts from, to return focus to after "Not yet". */
const sendButtonIds: Record<SendChannel, string> = {
  whatsapp: "send-whatsapp",
  email: "send-email",
  gmail: "send-gmail",
  copy: "copy-message",
};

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

/** The saved draft of this tab, brought in step with the enquiry list. */
function startState(products: string[], keepDraft: boolean) {
  const draft = keepDraft ? readDraft() : null;
  const values = draft
    ? mergeDraft(draft.values, products)
    : initialQuoteValues(products);
  const phase: Phase = draft?.pending
    ? { step: "check", channel: draft.pending }
    : { step: "editing" };
  return { values: withKeys(values), phase };
}

const noSubscribe = () => () => {};
/** Today as yyyy-mm-dd; empty in the server render so the HTML matches. */
const useToday = () =>
  useSyncExternalStore(
    noSubscribe,
    () => localDate(),
    () => "",
  );

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Quote request form. It never sends anything itself: the buttons open
 * WhatsApp, the buyer's email app or Gmail with the message filled in, or
 * copy it. The site can't see whether the buyer then pressed send, so it
 * asks ("Did you send it?"); "Yes" clears the form and the enquiry list.
 * With `keepDraft`, what is typed is kept in this tab's sessionStorage, so
 * it survives the reload phones often do while WhatsApp is open.
 */
export function QuoteForm({
  initialProducts = [],
  syncEnquiry = false,
  keepDraft = false,
}: {
  initialProducts?: string[];
  /** Keep the enquiry list in step with the chosen products. */
  syncEnquiry?: boolean;
  /** Restore and save the draft (browser-only renders). */
  keepDraft?: boolean;
}) {
  const [start] = useState(() => startState(initialProducts, keepDraft));
  const [values, setValues] = useState<FormState>(start.values);
  const [phase, setPhase] = useState<Phase>(start.phase);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [note, setNote] = useState<Note>(null);
  const [copied, setCopied] = useState<CopyItem | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const today = useToday();
  const nextKey = useRef(start.values.lines.length);
  // Element to focus after the next render: a row, a send button or a title.
  // A draft still waiting for an answer opens on the question.
  const pendingFocus = useRef<string | null>(
    start.phase.step === "check" ? SEND_CHECK_TITLE_ID : null,
  );
  // Set by a send button; the question gets focus when the buyer comes back.
  const awaitingReturn = useRef(false);

  const message = formatQuoteMessage(toQuoteRequest(values));
  const waHref = quoteWhatsappUrl(values);
  const mailHref = quoteMailtoUrl(values);
  const gmailHref = quoteGmailUrl(values);

  // Products chosen here stay in the enquiry list for the Products page.
  const chosenSlugs = values.lines
    .map((line) => line.product)
    .filter((slug) => getProduct(slug))
    .join(",");
  useEffect(() => {
    if (syncEnquiry) writeEnquiry(chosenSlugs ? chosenSlugs.split(",") : []);
  }, [syncEnquiry, chosenSlugs]);

  useEffect(() => {
    if (!keepDraft) return;
    if (phase.step === "done") clearDraft();
    else
      writeDraft({
        values,
        pending: phase.step === "check" ? phase.channel : null,
      });
  }, [keepDraft, values, phase]);

  useEffect(() => {
    if (!pendingFocus.current) return;
    document.getElementById(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  });

  // Coming back from WhatsApp or the email app: the tab was hidden, or the
  // window lost focus to the mail app. Move focus to "Did you send it?".
  useEffect(() => {
    let away = false;
    const leave = () => {
      if (awaitingReturn.current) away = true;
    };
    const back = () => {
      if (!away || document.visibilityState === "hidden") return;
      away = false;
      awaitingReturn.current = false;
      document.getElementById(SEND_CHECK_TITLE_ID)?.focus();
    };
    const onVisibility = () =>
      document.visibilityState === "hidden" ? leave() : back();
    window.addEventListener("blur", leave);
    window.addEventListener("focus", back);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("blur", leave);
      window.removeEventListener("focus", back);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  /** Any change makes the prepared message out of date, so the question goes. */
  const edited = () => {
    setPhase((p) => (p.step === "check" ? { step: "editing" } : p));
    setNote(null);
    setCopied(null);
  };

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
    const found = validateQuote(values, today || undefined);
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

  /** After a send button: ask whether the buyer sent it, once they're back. */
  const askIfSent = (channel: SendChannel) => {
    setPhase({ step: "check", channel });
    setNote(null);
    setCopied(null);
    awaitingReturn.current = true;
  };

  /** Send links open only when the form is valid. */
  const onSendLink = (
    e: MouseEvent<HTMLAnchorElement>,
    channel: SendChannel,
  ) => {
    if (!check()) e.preventDefault();
    else askIfSent(channel);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (check()) document.getElementById(sendButtonIds.whatsapp)?.focus();
  };

  const onCopyMessage = async () => {
    if (!check()) return;
    if (await copyToClipboard(message)) {
      askIfSent("copy");
    } else {
      setNote("copyFailed");
      setPreviewOpen(true);
    }
  };

  /** The copy buttons under "Did you send it?"; the question stays open. */
  const onCopyItem = async (item: CopyItem) => {
    const ok = await copyToClipboard(
      item === "message" ? message : site.contact.email,
    );
    setCopied(ok ? item : null);
    if (ok) {
      setNote(null);
    } else if (item === "message") {
      setNote("copyFailed");
      setPreviewOpen(true);
    } else {
      setNote("copyAddressFailed");
    }
  };

  const confirmSent = () => {
    if (phase.step !== "check") return;
    const key = nextKey.current++;
    setValues({ ...initialQuoteValues(), lines: [{ ...emptyLine(), key }] });
    setErrors({});
    setNote(null);
    setCopied(null);
    setPreviewOpen(false);
    setPhase({ step: "done", channel: phase.channel });
    pendingFocus.current = THANKS_TITLE_ID;
  };

  const notSentYet = () => {
    if (phase.step !== "check") return;
    pendingFocus.current = sendButtonIds[phase.channel];
    setPhase({ step: "editing" });
  };

  const restart = () => {
    pendingFocus.current = `product-${values.lines[0].key}`;
    setPhase({ step: "editing" });
  };

  if (phase.step === "done") {
    return <QuoteThanks channel={phase.channel} onRestart={restart} />;
  }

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
  const announcement =
    copied === "message"
      ? copy.status.copiedMessage
      : copied === "address"
        ? copy.status.copiedAddress
        : phase.step === "check"
          ? copy.check[phase.channel].body
          : "";
  const tertiary =
    "inline-flex min-h-11 items-center gap-2 rounded-control font-medium text-link underline-offset-4 hover:underline";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={copy.formLabel}
      className="space-y-6"
    >
      <p className="text-muted">{copy.requiredNote}</p>

      <FormSection
        n={1}
        title={copy.products.legend}
        hint={copy.products.hint}
        hintId="products-hint"
        describedBy="products-hint products-error"
      >
        {errors.products && (
          <div className="mb-3">
            <FieldError id="products-error">{errors.products}</FieldError>
          </div>
        )}

        <ol className="space-y-3">
          {values.lines.map((line, i) => {
            const n = i + 1;
            const productId = `product-${line.key}`;
            const lineError = errors.lines?.[i];
            const errorId = `line-${line.key}-error`;
            const quantityError = errors.quantities?.[i];
            const quantityErrorId = `quantity-${line.key}-error`;
            const taken = chosenElsewhere(i);
            const invalid = Boolean(lineError || (i === 0 && errors.products));
            const quantityId = `quantity-${line.key}`;
            const unitId = `unit-${line.key}`;
            // The row lays itself out by its own width. Narrow: the product on
            // top with the remove button beside its label, then quantity and
            // unit side by side. Wide: everything on one line.
            return (
              <li
                key={line.key}
                className="@container rounded-card bg-subtle p-4"
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 @xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_auto_auto]">
                  <label htmlFor={productId} className="self-end font-medium">
                    {copy.products.rowLabel(n)}
                  </label>
                  <label
                    htmlFor={quantityId}
                    className="row-start-3 mt-2 self-end font-medium @xl:col-start-2 @xl:row-start-1 @xl:mt-0"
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
                  <label
                    htmlFor={unitId}
                    className="col-start-2 row-start-3 mt-2 self-end font-medium @xl:col-start-3 @xl:row-start-1 @xl:mt-0"
                  >
                    {copy.products.unit}
                    <span className="sr-only">
                      {" "}
                      {copy.products.rowLabel(n)}
                    </span>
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
                    className={cn(
                      controlClasses,
                      "col-span-2 row-start-2 @xl:col-span-1",
                    )}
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
                    <option value={OTHER_PRODUCT}>{copy.products.other}</option>
                  </select>
                  <input
                    id={quantityId}
                    value={line.quantity}
                    onChange={(e) => setLine(i, { quantity: e.target.value })}
                    maxLength={limits.quantity}
                    aria-invalid={quantityError ? true : undefined}
                    aria-describedby={
                      quantityError ? quantityErrorId : undefined
                    }
                    dir="auto"
                    className={cn(
                      controlClasses,
                      "row-start-4 @xl:col-start-2 @xl:row-start-2",
                    )}
                  />
                  <select
                    id={unitId}
                    value={line.unit}
                    onChange={(e) =>
                      setLine(i, { unit: e.target.value as QuantityUnit })
                    }
                    className={cn(
                      controlClasses,
                      "col-start-2 row-start-4 w-auto @xl:col-start-3 @xl:row-start-2",
                    )}
                  >
                    {quantityUnits.map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeLine(i)}
                    className="col-start-2 row-start-1 inline-flex size-12 items-center justify-center justify-self-end rounded-pill border border-border-strong bg-surface text-muted hover:border-error hover:text-error @xl:col-start-4 @xl:row-start-2"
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
      </FormSection>

      <FormSection
        n={2}
        title={copy.delivery.legend}
        hint={copy.delivery.hint}
        hintId="delivery-hint"
      >
        <div className="grid gap-5 sm:grid-cols-2">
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
              min={today || undefined}
              value={values.requiredDate}
              onChange={(e) => setField("requiredDate", e.target.value)}
              className={controlClasses}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        n={3}
        title={copy.details.legend}
        hint={copy.details.hint}
        hintId="details-hint"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="name"
            label={copy.details.name}
            required
            error={errors.name}
          >
            <input
              {...text("name", { required: true, autoComplete: "name" })}
            />
          </Field>
          <Field
            id="company"
            label={copy.details.company}
            error={errors.company}
          >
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
          <Field
            id="email"
            label={copy.details.email}
            hint={copy.details.emailHint}
            error={errors.email}
          >
            <input
              {...text("email", { hint: true, autoComplete: "email" })}
              type="email"
              dir="ltr"
            />
          </Field>
        </div>
      </FormSection>

      {/* One field, so a label (not a fieldset) carries the section title. */}
      <div className={formCardClasses}>
        <label htmlFor="message" className={formTitleClasses}>
          <StepNumber n={4} />
          {copy.message.label}
        </label>
        <p id="message-hint" className="mt-2 text-muted">
          {copy.message.hint}
        </p>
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
          className={cn(controlClasses, "mt-6")}
        />
        <div className="mt-1.5 flex flex-wrap items-start justify-between gap-x-4">
          <div>
            {errors.message && (
              <FieldError id="message-error">{errors.message}</FieldError>
            )}
          </div>
          <p id="message-count" className="ml-auto text-sm text-muted">
            {copy.message.counter(values.message.length, limits.message)}
          </p>
        </div>
      </div>

      <div className="rounded-panel bg-subtle p-5 sm:p-8">
        <h2 className="text-subtitle font-medium">{copy.send.title}</h2>
        <p className="mt-2 text-muted">{copy.send.note}</p>

        {errorCount > 0 && (
          <p
            role="alert"
            className="mt-5 rounded-control border border-error bg-surface p-4 font-medium text-error"
          >
            {copy.errorSummary(errorCount)}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            id={sendButtonIds.whatsapp}
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => onSendLink(e, "whatsapp")}
            className={buttonClasses({ size: "lg" })}
          >
            <WhatsAppLogo className="size-5" />
            {copy.send.whatsapp}
            <span className="sr-only">{common.newTab}</span>
          </a>
          <a
            id={sendButtonIds.email}
            href={mailHref}
            onClick={(e) => onSendLink(e, "email")}
            className={buttonClasses({ size: "lg", variant: "secondary" })}
          >
            <Mail aria-hidden="true" className="size-5" />
            {copy.send.email}
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5">
          <span className="text-md text-muted">{copy.send.otherWays}</span>
          <a
            id={sendButtonIds.gmail}
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => onSendLink(e, "gmail")}
            className={tertiary}
          >
            {copy.send.gmail}
            <ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only">{common.newTab}</span>
          </a>
          <button
            id={sendButtonIds.copy}
            type="button"
            onClick={onCopyMessage}
            className={tertiary}
          >
            <Copy aria-hidden="true" className="size-4" />
            {copy.send.copy}
          </button>
        </div>

        <div role="status">
          {note && (
            <p className="mt-4 rounded-card bg-surface p-4 font-medium">
              {copy.status[note]}
            </p>
          )}
          <span className="sr-only">{announcement}</span>
        </div>

        {phase.step === "check" && (
          <SendCheck
            channel={phase.channel}
            gmailHref={gmailHref}
            copied={copied}
            onCopy={onCopyItem}
            onGmail={() => askIfSent("gmail")}
            onYes={confirmSent}
            onNotYet={notSentYet}
          />
        )}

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
