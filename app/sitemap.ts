import type { MetadataRoute } from "next";
import { footerNav } from "@/content/nav";
import { site } from "@/content/site";

// Static export: metadata route handlers must be marked static.
export const dynamic = "force-static";

/** Every page in the footer navigation, as absolute URLs on the configured site URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return footerNav.map((item) => ({
    url: new URL(item.href, site.url).toString(),
  }));
}
