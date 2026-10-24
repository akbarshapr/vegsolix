import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
};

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
        "inline-flex items-center gap-2 rounded-pill border border-primary/15 bg-surface px-3 py-1 text-sm font-semibold text-primary",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-pill bg-highlight" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  className,
  align = "left",
}: Props) {
  return (
    <div
      className={cn(
        "reveal max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-3xl font-bold sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-4 text-lg text-muted">{children}</div>}
    </div>
  );
}
