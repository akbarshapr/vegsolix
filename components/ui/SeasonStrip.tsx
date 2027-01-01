import type { Availability } from "@/content/products";
import { monthStates, type MonthState } from "@/lib/availability";
import { cn } from "@/lib/cn";
import { monthNames } from "@/lib/months";

/**
 * Twelve-month strip, January to December, drawn under the availability text
 * that names the same months, so it needs no separate key. Solid green marks
 * the months in that text (the season, or the peak); soft green marks the
 * rest of a year-round product's months; grey marks months with no supply.
 * Hidden from screen readers, which read the text instead. Nothing renders
 * when no month differs (plain year-round, or "ask for current list").
 */
export function SeasonStrip({
  availability,
  className,
}: {
  availability: Availability;
  className?: string;
}) {
  const states = monthStates(availability);
  if (!states) return null;
  const named: MonthState = states.includes("peak") ? "peak" : "available";
  return (
    <div
      aria-hidden="true"
      className={cn("grid grid-cols-12 gap-1", className)}
    >
      {states.map((state, i) => {
        const isNamed = state === named;
        return (
          <span
            key={monthNames[i]}
            className="flex flex-col items-center gap-1.5"
          >
            <span
              className={cn(
                "h-1.5 w-full rounded-pill",
                isNamed
                  ? "bg-rule-green"
                  : state === "available"
                    ? "bg-rule-green-soft"
                    : "bg-border",
              )}
            />
            <span
              className={cn(
                "text-[0.6875rem] leading-none",
                isNamed ? "font-medium text-heading" : "text-muted",
              )}
            >
              {monthNames[i][0]}
            </span>
          </span>
        );
      })}
    </div>
  );
}
