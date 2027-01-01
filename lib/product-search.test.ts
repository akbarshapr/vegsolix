import { describe, expect, it } from "vitest";
import { products } from "@/content/products";
import { matchesQuery, normalise, searchText } from "@/lib/product-search";

const search = (query: string) =>
  products.filter((p) => matchesQuery(searchText(p), query)).map((p) => p.slug);

describe("product search", () => {
  it("finds products by their alternative names", () => {
    expect(search("okra")).toEqual(["ladies-finger"]);
    expect(search("chayote")).toEqual(["chow-chow"]);
    expect(search("ivy gourd")).toEqual(["kovakka"]);
    expect(search("amla")).toEqual(["indian-gooseberries"]);
    expect(search("lauki")).toEqual(["bottle-gourd"]);
    expect(search("koorka")).toEqual(["chinese-potato"]);
  });

  it("ignores case, punctuation and word order", () => {
    expect(search("BIRDS EYE")).toEqual(["birds-eye-chillies"]);
    expect(search("gourd bitter")).toEqual(["bitter-gourd"]);
    expect(search("  ladies' finger ")).toEqual(["ladies-finger"]);
  });

  it("matches category names and returns everything for an empty query", () => {
    expect(search("fruits")).toHaveLength(5);
    expect(search("")).toHaveLength(18);
  });

  it("returns nothing for products not in the catalogue", () => {
    expect(search("pineapple")).toEqual([]);
  });
});

describe("normalise", () => {
  it("drops accents and apostrophes", () => {
    expect(normalise("Bird’s Éye")).toBe("birds eye");
  });
});
