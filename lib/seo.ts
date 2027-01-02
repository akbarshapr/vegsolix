import type { Metadata } from "next";
import { common, homeCopy } from "@/content/pages";
import { site } from "@/content/site";

type PageMetaInput = {
  /** Page title; the layout template adds " | Vegsolix Exports". Omit on the home page. */
  title?: string;
  description: string;
  /** Route path, e.g. "/about". Used for the canonical and Open Graph URLs. */
  path: string;
};

export const shareImage = {
  url: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: common.shareImageAlt,
} as const;

// Next.js replaces (not merges) nested objects like openGraph, so pages re-spread these.
const openGraphDefaults = {
  type: "website" as const,
  siteName: site.name,
  locale: "en",
  images: [{ ...shareImage }],
};

export const defaultTitle = homeCopy.seo.title;

/** Root defaults, used by app/layout.tsx. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.shortName,
  openGraph: openGraphDefaults,
  twitter: { card: "summary_large_image", images: [shareImage.url] },
  icons: {
    apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Until the site URL is set, keep every page out of search results.
  ...(site.indexable ? {} : { robots: { index: false, follow: false } }),
};

/** Per-page metadata. Every page exports `metadata = pageMetadata({...})`. */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaInput): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphDefaults,
      title: title ? `${title} | ${site.shortName}` : defaultTitle,
      description,
      url: path,
    },
  };
}
