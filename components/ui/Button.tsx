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

/*
 * md is 40px tall; its ::before stretches the tap area to 44px (the touch
 * target floor) without making the pill look bigger. lg is 44px.
 */
const sizes: Record<Size, string> = {
  md: "min-h-10 px-5 text-md before:absolute before:inset-x-0 before:-inset-y-0.5",
  lg: "min-h-11 px-6 text-md",
};

/** With an arrow: less padding on the right, where the arrow chip sits. */
const arrowSizes: Record<Size, string> = { md: "pr-1.5", lg: "pr-2" };

/** The round chip behind the arrow, tinted to suit each variant. */
const arrowChips: Record<Variant, string> = {
  primary: "bg-on-primary/15",
  secondary: "bg-subtle",
  inverse: "bg-primary text-on-primary",
  "outline-light": "bg-on-deep/15",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
} = {}) {
  return cn(
    "group/button relative inline-flex items-center justify-center gap-2 rounded-pill text-center font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    arrow && arrowSizes[size],
    className,
  );
}

type StyleProps = { variant?: Variant; size?: Size; arrow?: boolean };

/**
 * The arrow in a small round chip at the pill's right end; it nudges right on
 * hover (the global reduced-motion rule turns this off).
 */
const Arrow = ({ variant, size }: { variant: Variant; size: Size }) => (
  <span
    aria-hidden="true"
    className={cn(
      "ml-1 flex shrink-0 items-center justify-center rounded-pill",
      size === "lg" ? "size-8" : "size-7",
      arrowChips[variant],
    )}
  >
    <ArrowRight className="size-4 transition-transform duration-150 group-hover/button:translate-x-0.5" />
  </span>
);

/**
 * Internal routes use next/link; external, tel: and mailto: hrefs render a
 * plain anchor. `newTab` opens in a new tab with rel="noopener noreferrer"
 * and tells screen reader users.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow,
  newTab,
  className,
  href,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href"> &
  StyleProps & { href: string; newTab?: boolean; children?: ReactNode }) {
  const classes = buttonClasses({ variant, size, arrow, className });
  const content = (
    <>
      {children}
      {newTab && <span className="sr-only">{common.newTab}</span>}
      {arrow && <Arrow variant={variant} size={size} />}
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
