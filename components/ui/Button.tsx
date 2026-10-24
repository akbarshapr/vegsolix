import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline" | "outline-light" | "glass";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary shadow-soft hover:bg-primary-hover hover:shadow-lift",
  accent:
    "bg-accent text-on-accent shadow-soft hover:shadow-lift hover:brightness-105",
  outline:
    "border border-primary/30 bg-surface text-primary hover:border-primary hover:bg-subtle",
  "outline-light":
    "border border-on-deep/30 text-on-deep hover:border-on-deep/70 hover:bg-on-deep/10",
  glass:
    "border border-on-deep/20 bg-on-deep/10 text-on-deep backdrop-blur-md hover:bg-on-deep/20",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-base",
  lg: "min-h-13 px-7 text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "group/btn inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-300 ease-out-expo active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

/** Trailing arrow that nudges right when its button is hovered. */
function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-[1.1em] transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1"
    />
  );
}

type StyleProps = { variant?: Variant; size?: Size; arrow?: boolean };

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

/** Internal routes use next/link; external, tel: and mailto: hrefs render a plain anchor. */
export function ButtonLink({
  variant,
  size,
  arrow,
  className,
  href,
  children,
  ...props
}: Omit<ComponentProps<"a">, "href"> &
  StyleProps & { href: string; children?: ReactNode }) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      {children}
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
    <a href={href} className={classes} {...props}>
      {content}
    </a>
  );
}
