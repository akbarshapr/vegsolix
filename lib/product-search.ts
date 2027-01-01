import { categories, type Product } from "@/content/products";

/** Lowercase, drop accents and apostrophes, collapse everything else to spaces. */
export function normalise(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Everything a buyer might type for this product: names, other names, category. */
export function searchText(p: Product): string {
  const category = categories.find((c) => c.id === p.category)?.label ?? "";
  return normalise(
    [p.name, p.altName, ...(p.searchTerms ?? []), category]
      .filter(Boolean)
      .join(" "),
  );
}

/** True when every word of the query appears in the product's search text. */
export function matchesQuery(haystack: string, query: string): boolean {
  const words = normalise(query).split(" ").filter(Boolean);
  return words.every((word) => haystack.includes(word));
}
