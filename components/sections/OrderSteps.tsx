import { common, orderSteps } from "@/content/pages";
import { cn } from "@/lib/cn";

const stepNumber = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The five order steps from the PDF.
 * - "timeline": a vertical list with numbered markers (How to order page).
 * - "brief": one row of titles for the home page.
 */
export function OrderSteps({
  variant = "timeline",
  className,
}: {
  variant?: "timeline" | "brief";
  className?: string;
}) {
  if (variant === "brief") {
    return (
      <ol
        className={cn(
          "grid gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-5",
          className,
        )}
      >
        {orderSteps.map((step, i) => (
          <li
            key={step.title}
            className="flex items-baseline gap-4 border-t border-border-strong pt-4 sm:block"
          >
            <span
              aria-hidden="true"
              className="w-6 shrink-0 text-sm font-medium text-positive tabular-nums"
            >
              {stepNumber(i)}
            </span>
            <p className="font-medium text-heading sm:mt-2">
              <span className="sr-only">{common.stepLabel(i + 1)}</span>
              {step.title}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className={className}>
      {orderSteps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 pb-9 last:pb-0">
          {i < orderSteps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-11 bottom-1 left-5 w-px bg-border"
            />
          )}
          <span
            aria-hidden="true"
            className="relative flex size-10 shrink-0 items-center justify-center rounded-pill border border-border-strong bg-surface text-sm font-medium text-heading tabular-nums"
          >
            {stepNumber(i)}
          </span>
          <div className="pt-1.5">
            <h3 className="text-lg font-medium">
              <span className="sr-only">{common.stepLabel(i + 1)}</span>
              {step.title}
            </h3>
            <p className="mt-1.5 text-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
