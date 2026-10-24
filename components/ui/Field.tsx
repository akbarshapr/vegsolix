import type { ReactNode } from "react";

export const controlClasses =
  "block w-full rounded-control border border-border bg-surface px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_var(--brand-shadow)] transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/15 focus-visible:outline-none aria-[invalid=true]:border-error aria-[invalid=true]:focus:ring-error/15";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** Label, hint and inline error around a single control. Pair with `fieldA11y`. */
export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-sm font-semibold text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/** ARIA attributes linking a control to its hint and error text. */
export function fieldA11y(
  id: string,
  {
    hint,
    error,
    required,
  }: { hint?: string; error?: string; required?: boolean },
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
