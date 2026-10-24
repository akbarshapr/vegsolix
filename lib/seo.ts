import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMetaInput = {
  title?: string;
  description?: string;
  /** Route path, e.g. "/about". Used for canonical and Open Graph URL. */
  path: string;
  // TODO: default OG image at /brand/og-image.png (Phase 2).
  image?: string;
};

// Next.js replaces (not merges) nested objects like openGraph, so pages re-spread these.
const openGraphDefaults = {
  type: "website",
  siteName: site.name,
  locale: "en_IN",
} as const;

/** Root defaults, used by app/layout.tsx. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Fresh Kerala produce exporter`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: openGraphDefaults,
  twitter: { card: "summary_large_image" },
};

/** Per-page metadata. Every page exports `metadata = pageMetadata({...})`. */
export function pageMetadata({
  title,
  description = site.description,
  path,
  image,
}: PageMetaInput): Metadata {
  const ogTitle = title ? `${title} | ${site.shortName}` : site.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphDefaults,
      title: ogTitle,
      description,
      url: path,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}
