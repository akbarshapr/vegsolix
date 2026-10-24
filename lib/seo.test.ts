import { describe, expect, it } from "vitest";
import { pageMetadata } from "@/lib/seo";

describe("pageMetadata", () => {
  it("sets title, canonical and Open Graph URL from the path", () => {
    const meta = pageMetadata({ title: "About", path: "/about" });
    expect(meta.title).toBe("About");
    expect(meta.alternates?.canonical).toBe("/about");
    expect(meta.openGraph).toMatchObject({
      url: "/about",
      siteName: "VEGSOLIX EXPORTS LLP",
      title: "About | Vegsolix Exports",
    });
  });

  it("omits title so the root default applies on the home page", () => {
    expect(pageMetadata({ path: "/" })).not.toHaveProperty("title");
  });
});
