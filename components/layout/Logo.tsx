import Image from "next/image";
import Link from "next/link";
import { common } from "@/content/pages";
import { site } from "@/content/site";

/**
 * The header's home link: just the "VS" mark from the company logo (the
 * footer shows the full logo with the name). Shown smaller than its file,
 * never stretched or redrawn; the alt text names the company.
 */
export function Logo() {
  const { src, width, height } = site.logoMark;
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 shrink-0 items-center rounded-control"
    >
      <Image
        src={src}
        width={width}
        height={height}
        alt={common.logoAlt}
        loading="eager"
        className="h-8 w-auto lg:h-9"
      />
    </Link>
  );
}
