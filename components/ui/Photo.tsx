import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** Path under /public, e.g. /images/products/fresh-ginger.webp */
  src: string;
  alt: string;
  /** Aspect ratio and sizing classes for the frame, e.g. "aspect-[4/3]". */
  className?: string;
  sizes?: string;
  /** Shown instead when the file is missing; nothing by default. */
  fallback?: ReactNode;
};

/**
 * Server-only. Renders the image if the file exists in /public at build
 * time, and the fallback (or nothing) otherwise, so a missing photo never
 * leaves a broken image.
 */
export function Photo({
  src,
  alt,
  className,
  sizes = "100vw",
  fallback = null,
}: Props) {
  if (!fs.existsSync(path.join(process.cwd(), "public", src))) return fallback;
  return (
    <div className={cn("relative overflow-hidden bg-subtle", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
