import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { common } from "@/content/pages";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "inverse" | "outline-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary:
    "border border-border-strong bg-surface text-heading hover:border-heading",
  inverse: "bg-surface text-primary hover:bg-subtle",
  "outline-light":
    "border border-on-deep/60 text-on-deep hover:border-on-deep hover:bg-on-deep/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "group/button inline-flex items-center justify-center gap-2 rounded-pill text-center font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type StyleProps = { variant?: Variant; size?: Size; arrow?: boolean };

/** Nudges right on hover; the global reduced-motion rule turns this off. */
const Arrow = () => (
  <ArrowRight
    aria-hidden="true"
    className="size-[1.1em] shrink-0 transition-transform duration-150 group-hover/button:translate-x-0.5"
  />
);

export function Button({
  variant,
  size,
  arrow,
  className,
  type = "button",
  children,
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/**
 * Internal routes use next/link; external, tel: and mailto: hrefs render a
 * plain anchor. `newTab` opens in a new tab with rel="noopener noreferrer"
 * and tells screen reader users.
 */
export function ButtonLink({
  variant,
  size,
  arrow,
  newTab,
  className,
  href,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href"> &
  StyleProps & { href: string; newTab?: boolean; children?: ReactNode }) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      {children}
      {newTab && <span className="sr-only">{common.newTab}</span>}
      {arrow && <Arrow />}
    </>
  );
  if (href.startsWith("/"))
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  return (
    <a
      href={href}
      className={classes}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {content}
    </a>
  );
}
