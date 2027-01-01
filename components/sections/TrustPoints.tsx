import { trustPoints } from "@/content/pages";
import { cn } from "@/lib/cn";

/** The PDF's three trust points as one row, divided by hairlines. */
export function TrustPoints({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "grid border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-border",
        className,
      )}
    >
      {trustPoints.map((point) => (
        <li
          key={point.title}
          className="border-b border-border py-5 sm:border-b-0 sm:px-6 sm:pt-6 sm:pb-0 sm:first:pl-0"
        >
          <p className="text-lg font-medium text-heading">{point.title}</p>
          <p className="mt-1 text-sm text-muted">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}
