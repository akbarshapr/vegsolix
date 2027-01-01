import { describe, expect, it } from "vitest";
import {
  categories,
  categorySummary,
  getProduct,
  productName,
  productNumber,
  products,
  productsInCategory,
} from "@/content/products";
import { availabilityText } from "@/lib/availability";

/**
 * The catalogue as printed in the company PDF (pages 3–5) and the brief's
 * check table. Availability uses an en dash where the PDF has " - ".
 */
const pdf: [number, string, string, string][] = [
  [1, "Bird's Eye Chillies", "Chillies & Roots", "Year-round"],
  [2, "Green Chillies", "Chillies & Roots", "Year-round"],
  [3, "Fresh Ginger", "Chillies & Roots", "Year-round, peak Dec–Mar"],
  [4, "Shallots", "Chillies & Roots", "Year-round"],
  [
    5,
    "Chinese Potato (Koorka)",
    "Chillies & Roots",
    "Seasonal, approx. Nov–Mar",
  ],
  [6, "Drumsticks", "Everyday Vegetables", "Year-round, peak Mar–Jun"],
  [7, "Cluster Beans", "Everyday Vegetables", "Year-round"],
  [8, "Bitter Gourd", "Everyday Vegetables", "Year-round"],
  [9, "Bottle Gourd (Lauki)", "Everyday Vegetables", "Year-round"],
  [10, "Chow Chow (Chayote)", "Everyday Vegetables", "Year-round"],
  [11, "Kovakka (Ivy Gourd)", "Everyday Vegetables", "Year-round"],
  [12, "Ladies Finger (Okra)", "Everyday Vegetables", "Year-round"],
  [13, "Raw Green Mangoes", "Fruits & More", "Seasonal, approx. Feb–May"],
  [
    14,
    "Indian Gooseberries (Amla)",
    "Fruits & More",
    "Seasonal, approx. Nov–Feb",
  ],
  [15, "Coconut", "Fruits & More", "Year-round"],
  [16, "Fresh Banana Leaves", "Fruits & More", "Year-round"],
  [
    17,
    "Other Seasonal Kerala Vegetables",
    "Seasonal Specials",
    "Seasonal; ask for current list",
  ],
  [
    18,
    "Seasonal Tropical Fruits",
    "Fruits & More",
    "Seasonal; ask for current list",
  ],
];

const categoryLabel = (id: string) =>
  categories.find((c) => c.id === id)?.label;

describe("product catalogue", () => {
  it("has exactly the 18 PDF products, in the PDF's order", () => {
    expect(products).toHaveLength(18);
    expect(
      products.map((p) => [
        Number(productNumber(p)),
        productName(p),
        categoryLabel(p.category),
        availabilityText(p.availability),
      ]),
    ).toEqual(pdf);
  });

  it("splits 5 / 7 / 5 / 1 across the four categories", () => {
    expect(
      categories.map((c) => [c.label, productsInCategory(c.id).length]),
    ).toEqual([
      ["Chillies & Roots", 5],
      ["Everyday Vegetables", 7],
      ["Fruits & More", 5],
      ["Seasonal Specials", 1],
    ]);
  });

  it("uses the buyer's packing for every product", () => {
    for (const p of products)
      expect(p.packing).toBe("As per buyer's requirement");
  });

  it("shows 'On request' as the minimum order until the owner confirms 3 kg", () => {
    // The PDF says "3 kg minimum" for Fresh Ginger and Shallots. The brief's
    // safe default is "On request" until the owner confirms it.
    for (const p of products) expect(p.minOrder).toBe("On request");
  });

  it("has unique slugs and the alternative names buyers search for", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(products.map((p) => p.altName).filter(Boolean)).toEqual([
      "Koorka",
      "Lauki",
      "Chayote",
      "Ivy Gourd",
      "Okra",
      "Amla",
    ]);
  });

  it("matches the PDF descriptions for a sample of products", () => {
    expect(getProduct("fresh-ginger")?.description).toBe(
      "Firm, aromatic rhizomes with strong pungency, sorted by size for consistent quality.",
    );
    expect(getProduct("coconut")?.description).toBe(
      "A signature crop of South India: mature coconuts for cooking, grating and everyday culinary use.",
    );
  });

  it("summarises the Seasonal Specials category as the PDF does", () => {
    const seasonal = categories.find((c) => c.id === "seasonal-specials");
    expect(seasonal && categorySummary(seasonal)).toBe(
      "Other seasonal vegetables from South India, sourced to buyer requirements.",
    );
  });
});
