import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  /** Path under /public, e.g. /images/products/fresh-ginger.webp */
  src: string;
  alt: string;
  /** Aspect ratio and sizing classes for the frame, e.g. "aspect-[4/3]". */
  className?: string;
  sizes?: string;
};

/**
 * Server-only. Renders the image if the file exists in /public at build
 * time, and nothing otherwise, so a missing photo never leaves an empty box.
 */
export function Photo({ src, alt, className, sizes = "100vw" }: Props) {
  if (!fs.existsSync(path.join(process.cwd(), "public", src))) return null;
  return (
    <div className={cn("relative overflow-hidden bg-subtle", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
