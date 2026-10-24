import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Apple, Carrot, Leaf, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const fallbackIcons = {
  vegetable: Carrot,
  fruit: Apple,
  leaf: Leaf,
} satisfies Record<string, LucideIcon>;

type Props = {
  /** Path under /public, e.g. /images/products/ginger.webp */
  src: string;
  alt: string;
  /** Aspect ratio + sizing classes for the frame, e.g. "aspect-[4/3]". */
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackIcon?: keyof typeof fallbackIcons;
  /** Set false to render nothing (instead of a placeholder) when the file is missing. */
  placeholder?: boolean;
};

/**
 * Renders the image if it exists in /public at build time, otherwise a
 * token-coloured placeholder. Dropping a real WebP into /public swaps it in.
 * TODO(owner): supply real photos (PLAN.md D5).
 */
export function Photo({
  src,
  alt,
  className,
  sizes = "100vw",
  priority,
  fallbackIcon = "leaf",
  placeholder = true,
}: Props) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));

  if (!exists) {
    if (!placeholder) return null;
    const Icon = fallbackIcons[fallbackIcon];
    return (
      <div
        {...(alt
          ? { role: "img", "aria-label": alt }
          : { "aria-hidden": true })}
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-subtle text-primary/35",
          className,
        )}
      >
        <Icon
          aria-hidden="true"
          className="size-1/4 max-h-20 max-w-20"
          strokeWidth={1.25}
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-subtle", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
