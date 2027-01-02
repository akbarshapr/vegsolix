import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small label above a heading, led by a green dot (the PDF's accent colour). */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-md font-medium text-positive",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-pill bg-rule-green"
      />
      {children}
    </p>
  );
}

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  /** A link shown beside the heading on wide screens, below it on small ones. */
  action?: ReactNode;
  className?: string;
};

/**
 * Section title, with an optional eyebrow and an optional link ("View all
 * products") on the right on wide screens. Sections keep to the title and
 * let their content speak; page introductions live in PageHeader.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  action,
  className,
}: Props) {
  const heading = (
    <div className="max-w-3xl">
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-title font-medium">
        {title}
      </h2>
    </div>
  );
  if (!action) return <div className={className}>{heading}</div>;
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      {heading}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
