import type { ReactNode } from "react";
import { common } from "@/content/pages";
import { cn } from "@/lib/cn";

export const controlClasses =
  "block min-h-12 w-full rounded-control border border-border-strong bg-surface px-4 py-2.5 text-base text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-muted hover:border-heading focus:border-link focus:ring-4 focus:ring-link/15 focus-visible:outline-none aria-[invalid=true]:border-error aria-[invalid=true]:focus:ring-error/15";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  /** Hide the label visually (it stays available to screen readers). */
  hideLabel?: boolean;
  /** Show "(optional)" after the label of a field that isn't required. */
  showOptional?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label, hint and inline error around a single control. Pair with `fieldA11y`. */
export function Field({
  id,
  label,
  required,
  hint,
  error,
  hideLabel,
  showOptional = true,
  className,
  children,
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={cn(
          "mb-1.5 block font-medium text-ink",
          hideLabel && "sr-only",
        )}
      >
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" "}
            *
          </span>
        ) : showOptional ? (
          <span className="font-normal text-muted">{common.optional}</span>
        ) : null}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-error">
      {children}
    </p>
  );
}

/** ARIA attributes linking a control to its hint and error text. */
export function fieldA11y(
  id: string,
  {
    hint,
    error,
    required,
  }: { hint?: boolean; error?: string; required?: boolean } = {},
) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    id,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    "aria-required": required || undefined,
  };
}
