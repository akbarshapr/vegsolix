import { describe, expect, it } from "vitest";
import { baseMetadata, pageMetadata } from "@/lib/seo";

describe("pageMetadata", () => {
  it("sets title, canonical, Open Graph URL and share image from the path", () => {
    const meta = pageMetadata({
      title: "About us",
      description: "About the company.",
      path: "/about",
    });
    expect(meta.title).toBe("About us");
    expect(meta.alternates?.canonical).toBe("/about");
    expect(meta.openGraph).toMatchObject({
      url: "/about",
      siteName: "VEGSOLIX EXPORTS LLP",
      title: "About us | Vegsolix Exports",
      description: "About the company.",
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630 }],
    });
  });

  it("omits title so the root default applies on the home page", () => {
    expect(pageMetadata({ description: "x", path: "/" })).not.toHaveProperty(
      "title",
    );
  });
});

describe("baseMetadata", () => {
  it("keeps pages out of search results until the site URL is set", () => {
    // NEXT_PUBLIC_SITE_URL is not set in tests.
    expect(baseMetadata.robots).toEqual({ index: false, follow: false });
  });
});
