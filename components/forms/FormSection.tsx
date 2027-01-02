import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Card that holds one numbered part of the quote form. */
export const formCardClasses = "rounded-panel border border-border p-5 sm:p-8";

export const formTitleClasses =
  "flex items-center gap-3 font-heading text-subtitle font-medium text-heading";

/** The round number before a section title; screen readers skip it. */
export function StepNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-subtle-green text-base text-positive tabular-nums"
    >
      {n}
    </span>
  );
}

/**
 * A numbered fieldset in a card: the legend names the group for screen
 * readers, and the hint sits under it.
 */
export function FormSection({
  n,
  title,
  hint,
  hintId,
  describedBy,
  className,
  children,
}: {
  n: number;
  title: string;
  hint?: string;
  hintId?: string;
  /** Ids the fieldset is described by; defaults to the hint. */
  describedBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(formCardClasses, className)}>
      <fieldset aria-describedby={describedBy ?? (hint ? hintId : undefined)}>
        {/* A legend can't reliably be a flex box, so the span inside is. */}
        <legend className="w-full">
          <span className={formTitleClasses}>
            <StepNumber n={n} />
            {title}
          </span>
        </legend>
        {hint && (
          <p id={hintId} className="mt-2 text-muted">
            {hint}
          </p>
        )}
        <div className="mt-6">{children}</div>
      </fieldset>
    </div>
  );
}
