/**
 * Product catalogue: the 18 products from the company PDF (pages 3–5), in
 * the PDF's order. A product's catalogue number is its position in this list.
 *
 * To add a product, copy one entry, give it a unique `slug` (lowercase, words
 * joined by hyphens) and put it where it should appear in the numbering.
 */
import type { MonthRange } from "@/lib/months";

export type CategoryId =
  | "chillies-roots"
  | "everyday-vegetables"
  | "fruits-more"
  | "seasonal-specials";

export type Category = {
  id: CategoryId;
  label: string;
  /** Optional summary; otherwise the category card lists its product names. */
  summary?: string;
};

export const categories: Category[] = [
  { id: "chillies-roots", label: "Chillies & Roots" },
  { id: "everyday-vegetables", label: "Everyday Vegetables" },
  { id: "fruits-more", label: "Fruits & More" },
  {
    id: "seasonal-specials",
    label: "Seasonal Specials",
    summary:
      "Other seasonal vegetables from South India, sourced to buyer requirements.",
  },
];

/**
 * Availability windows are indicative (PDF page 5). Month numbers: 1 = January.
 * - "year-round", optionally with peak months
 * - "seasonal": an approximate window, which may cross the new year (Nov–Mar)
 * - "ask": seasonal, buyers ask for the current list
 */
export type Availability =
  | { kind: "year-round"; peak?: MonthRange }
  | { kind: "seasonal"; window: MonthRange }
  | { kind: "ask" };

export type Product = {
  slug: string;
  name: string;
  /** Shown in brackets after the name, e.g. "Ladies Finger (Okra)", and searchable. */
  altName?: string;
  /** Extra search words only; never displayed. */
  searchTerms?: string[];
  category: CategoryId;
  description: string;
  minOrder: string;
  packing: string;
  availability: Availability;
  /** Shown in the home page selection. */
  featured?: boolean;
  /**
   * Optional photo in /public, e.g. { src: "/images/products/fresh-ginger.webp", alt: "…" }.
   * Shown on the product cards; without one, a card shows a plain placeholder.
   * Use the company's own photos: the ones set now are temporary stock
   * placeholders (credits in docs/photo-credits.md).
   */
  image?: { src: string; alt: string };
};

const ON_REQUEST = "On request";
const BUYER_PACKING = "As per buyer's requirement";

export const products: Product[] = [
  {
    slug: "birds-eye-chillies",
    name: "Bird's Eye Chillies",
    searchTerms: ["bird eye chilli", "birds eye chili", "kanthari"],
    category: "chillies-roots",
    description:
      "Small, fiery chillies with intense heat and a sharp aroma, a favourite in Asian and Middle Eastern kitchens.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/birds-eye-chillies.webp",
      alt: "Red bird's eye chillies piled in a crate",
    },
  },
  {
    slug: "green-chillies",
    name: "Green Chillies",
    searchTerms: ["green chili", "mirchi"],
    category: "chillies-roots",
    description:
      "Fresh green chillies with a clean, medium-to-hot bite, essential in Indian and Asian cooking.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/green-chillies.webp",
      alt: "A heap of long green chillies",
    },
  },
  {
    slug: "fresh-ginger",
    name: "Fresh Ginger",
    category: "chillies-roots",
    description:
      "Firm, aromatic rhizomes with strong pungency, sorted by size for consistent quality.",
    // TODO(owner): the PDF says "3 kg minimum". Confirm it before showing it.
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round", peak: { from: 12, to: 3 } },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/fresh-ginger.webp",
      alt: "A heap of fresh ginger roots",
    },
  },
  {
    slug: "shallots",
    name: "Shallots",
    searchTerms: ["small onions", "sambar onions"],
    category: "chillies-roots",
    description:
      "Small red shallots with a sweet-sharp taste, a staple of South Indian cooking.",
    // TODO(owner): the PDF says "3 kg minimum". Confirm it before showing it.
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/shallots.webp",
      alt: "A heap of small pink shallots",
    },
  },
  {
    slug: "chinese-potato",
    name: "Chinese Potato",
    altName: "Koorka",
    searchTerms: ["coleus"],
    category: "chillies-roots",
    description:
      "Small tuber with an earthy, nutty flavour, a Kerala speciality.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "seasonal", window: { from: 11, to: 3 } },
    // TODO(owner): no photo yet (no free photo of koorka exists); add your own.
  },
  {
    slug: "drumsticks",
    name: "Drumsticks",
    searchTerms: ["moringa"],
    category: "everyday-vegetables",
    description: "Long, tender green pods used in sambar, curries and soups.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round", peak: { from: 3, to: 6 } },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/drumsticks.webp",
      alt: "Long green drumstick pods on a table",
    },
  },
  {
    slug: "cluster-beans",
    name: "Cluster Beans",
    searchTerms: ["guar"],
    category: "everyday-vegetables",
    description: "Crisp, tender green pods for stir-fries and dry curries.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/cluster-beans.webp",
      alt: "A pile of fresh cluster beans",
    },
  },
  {
    slug: "bitter-gourd",
    name: "Bitter Gourd",
    searchTerms: ["karela", "bitter melon"],
    category: "everyday-vegetables",
    description:
      "Ridged green gourd prized for its distinctive bitter flavour.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/bitter-gourd.webp",
      alt: "Ridged green bitter gourds piled together",
    },
  },
  {
    slug: "bottle-gourd",
    name: "Bottle Gourd",
    altName: "Lauki",
    searchTerms: ["calabash"],
    category: "everyday-vegetables",
    description:
      "Pale green, mild-tasting gourd, versatile in curries, soups and sweets.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/bottle-gourd.webp",
      alt: "Pale green bottle gourds with water drops",
    },
  },
  {
    slug: "chow-chow",
    name: "Chow Chow",
    altName: "Chayote",
    category: "everyday-vegetables",
    description:
      "Light green, pear-shaped squash with a mild, slightly sweet taste.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/chow-chow.webp",
      alt: "A pile of light green chow chow (chayote)",
    },
  },
  {
    slug: "kovakka",
    name: "Kovakka",
    altName: "Ivy Gourd",
    searchTerms: ["tindora"],
    category: "everyday-vegetables",
    description:
      "Small, crisp, finger-shaped green gourd, popular in thoran and stir-fries.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/kovakka.webp",
      alt: "Small striped kovakka (ivy gourd)",
    },
  },
  {
    slug: "ladies-finger",
    name: "Ladies Finger",
    altName: "Okra",
    searchTerms: ["bhindi", "lady finger", "lady's finger"],
    category: "everyday-vegetables",
    description:
      "Tender green pods for curries, fries and sambar, harvested young.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/ladies-finger.webp",
      alt: "Fresh green ladies finger (okra) pods",
    },
  },
  {
    slug: "raw-green-mangoes",
    name: "Raw Green Mangoes",
    searchTerms: ["raw mango", "green mango"],
    category: "fruits-more",
    description: "Firm, sour green mangoes for pickles, chutneys and curries.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "seasonal", window: { from: 2, to: 5 } },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/raw-green-mangoes.webp",
      alt: "A heap of raw green mangoes",
    },
  },
  {
    slug: "indian-gooseberries",
    name: "Indian Gooseberries",
    altName: "Amla",
    searchTerms: ["gooseberry", "nellikka"],
    category: "fruits-more",
    description:
      "Firm green gooseberries with high vitamin C, used fresh and in pickles and juices.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "seasonal", window: { from: 11, to: 2 } },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/indian-gooseberries.webp",
      alt: "Indian gooseberries (amla) on a branch",
    },
  },
  {
    slug: "coconut",
    name: "Coconut",
    searchTerms: ["coconuts"],
    category: "fruits-more",
    description:
      "A signature crop of South India: mature coconuts for cooking, grating and everyday culinary use.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    featured: true,
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/coconut.webp",
      alt: "Mature coconuts in their husks",
    },
  },
  {
    slug: "fresh-banana-leaves",
    name: "Fresh Banana Leaves",
    searchTerms: ["banana leaf"],
    category: "fruits-more",
    description:
      "Large, flexible, unblemished leaves for serving, steaming and wrapping food.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "year-round" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/fresh-banana-leaves.webp",
      alt: "Close-up of a fresh green banana leaf",
    },
  },
  {
    // TODO(owner): the PDF calls this "Kerala" here but "South India" on page 2. Confirm the name.
    slug: "other-seasonal-kerala-vegetables",
    name: "Other Seasonal Kerala Vegetables",
    category: "seasonal-specials",
    description:
      "A range of local seasonal vegetables, sourced on request to match buyer needs.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "ask" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/other-seasonal-kerala-vegetables.webp",
      alt: "Assorted fresh vegetables on a market stall",
    },
  },
  {
    slug: "seasonal-tropical-fruits",
    name: "Seasonal Tropical Fruits",
    category: "fruits-more",
    description:
      "Tropical fruits grown across South India, supplied in season. Ask us what is available now.",
    minOrder: ON_REQUEST,
    packing: BUYER_PACKING,
    availability: { kind: "ask" },
    // TODO(owner): stock placeholder; replace with your own photo.
    image: {
      src: "/images/products/seasonal-tropical-fruits.webp",
      alt: "Pineapples, watermelons and other tropical fruits at a market",
    },
  },
];

/** Display name as in the PDF: "Ladies Finger (Okra)". */
export const productName = (p: Product) =>
  p.altName ? `${p.name} (${p.altName})` : p.name;

/** Catalogue number, "01" to "18", matching the PDF. */
export const productNumber = (p: Product) =>
  String(products.indexOf(p) + 1).padStart(2, "0");

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const productsInCategory = (id: CategoryId) =>
  products.filter((p) => p.category === id);

export const featuredProducts = products.filter((p) => p.featured);

/** What a category card lists: its summary, or its product names. */
export const categorySummary = (c: Category) =>
  c.summary ??
  productsInCategory(c.id)
    .map((p) => p.name)
    .join(", ");
