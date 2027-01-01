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
        "inline-flex items-center gap-2 text-sm font-medium text-positive",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-pill bg-rule-green"
      />
      {children}
    </p>
  );
}

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  /** A link shown beside the heading on wide screens, below it on small ones. */
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  action,
  className,
}: Props) {
  const heading = (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {children && <div className="mt-4 text-lg text-muted">{children}</div>}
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
