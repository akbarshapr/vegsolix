import { Handshake, History, Sprout, type LucideIcon } from "lucide-react";
import { trustPoints } from "@/content/pages";
import { cn } from "@/lib/cn";

const icons: Record<(typeof trustPoints)[number]["id"], LucideIcon> = {
  experience: History,
  farms: Sprout,
  direct: Handshake,
};

/**
 * The PDF's three trust points, each with an icon, in one row divided by
 * hairlines (stacked on phones). Used under the home hero and on About.
 */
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
      {trustPoints.map((point) => {
        const Icon = icons[point.id];
        return (
          <li
            key={point.id}
            className="flex gap-4 border-b border-border py-6 sm:flex-col sm:gap-3 sm:border-b-0 sm:px-6 sm:pt-8 sm:pb-0 sm:first:pl-0 lg:flex-row lg:gap-4"
          >
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-pill bg-subtle-green text-positive"
            >
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-lg font-medium text-heading">{point.title}</p>
              <p className="mt-0.5 text-md text-muted">{point.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
