import Image from "next/image";
import Link from "next/link";
import { common } from "@/content/pages";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The logo from the company PDF, unchanged (480 × 273 px on white). It is
 * only ever shown smaller than that size, never stretched or redrawn.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0", className)}>
      <Image
        src={site.logo.src}
        width={site.logo.width}
        height={site.logo.height}
        alt={common.logoAlt}
        loading="eager"
        className="h-10 w-auto lg:h-11"
      />
    </Link>
  );
}
