/**
 * Product catalogue. Sample list — TODO(owner): confirm final list and
 * year-round vs seasonal availability (PLAN.md D4).
 * Images are placeholders until real photos are supplied (D5).
 */
export type ProductCategory = "vegetable" | "fruit";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  /** One line, no claims. */
  short: string;
  /** Phase 2 detail page. */
  description?: string;
  /** /images/products/<slug>.webp */
  image: string;
  imageAlt: string;
  /** TODO(owner): only if confirmed. */
  availability?: string;
};

const img = (slug: string) => `/images/products/${slug}.webp`;

export const products: Product[] = [
  // Vegetables
  {
    slug: "elephant-foot-yam",
    name: "Elephant foot yam",
    category: "vegetable",
    short: "Whole tubers sourced from Kerala growers.",
    image: img("elephant-foot-yam"),
    imageAlt: "Whole elephant foot yam tubers",
  },
  {
    slug: "tapioca",
    name: "Tapioca",
    category: "vegetable",
    short: "Fresh cassava roots, a Kerala staple crop.",
    image: img("tapioca"),
    imageAlt: "Fresh tapioca roots stacked together",
  },
  {
    slug: "raw-banana-nendran",
    name: "Raw banana (nendran)",
    category: "vegetable",
    short: "Green nendran bananas for cooking.",
    image: img("raw-banana-nendran"),
    imageAlt: "A bunch of green raw nendran bananas",
  },
  {
    slug: "ginger",
    name: "Ginger",
    category: "vegetable",
    short: "Fresh ginger rhizomes.",
    image: img("ginger"),
    imageAlt: "Fresh ginger rhizomes",
  },
  {
    slug: "green-chilli",
    name: "Green chilli",
    category: "vegetable",
    short: "Fresh green chillies.",
    image: img("green-chilli"),
    imageAlt: "A pile of fresh green chillies",
  },
  {
    slug: "drumstick",
    name: "Drumstick",
    category: "vegetable",
    short: "Moringa pods, cut to length on request.",
    image: img("drumstick"),
    imageAlt: "Bundled drumstick (moringa) pods",
  },
  {
    slug: "ash-gourd",
    name: "Ash gourd",
    category: "vegetable",
    short: "Whole ash gourds.",
    image: img("ash-gourd"),
    imageAlt: "Whole ash gourds with a pale waxy skin",
  },
  {
    slug: "shallots",
    name: "Shallots",
    category: "vegetable",
    short: "Small red onions (shallots).",
    image: img("shallots"),
    imageAlt: "Small red shallots",
  },
  // Fruits
  {
    slug: "nendran-banana",
    name: "Nendran banana",
    category: "fruit",
    short: "Ripe nendran bananas from Kerala.",
    image: img("nendran-banana"),
    imageAlt: "Ripe yellow nendran bananas",
  },
  {
    slug: "pineapple",
    name: "Pineapple",
    category: "fruit",
    short: "Fresh whole pineapples.",
    image: img("pineapple"),
    imageAlt: "Whole fresh pineapples",
  },
  {
    slug: "jackfruit",
    name: "Jackfruit",
    category: "fruit",
    short: "Whole jackfruit.",
    image: img("jackfruit"),
    imageAlt: "A whole jackfruit with green spiky skin",
  },
  {
    slug: "mango",
    name: "Mango",
    category: "fruit",
    short: "Fresh mangoes in season.",
    image: img("mango"),
    imageAlt: "Ripe mangoes",
  },
  {
    slug: "papaya",
    name: "Papaya",
    category: "fruit",
    short: "Fresh whole papayas.",
    image: img("papaya"),
    imageAlt: "Whole papayas, one cut open",
  },
  {
    slug: "coconut",
    name: "Coconut",
    category: "fruit",
    short: "Mature coconuts from Kerala.",
    image: img("coconut"),
    imageAlt: "Husked mature coconuts",
  },
];

export const categoryLabels: Record<ProductCategory, string> = {
  vegetable: "Vegetables",
  fruit: "Fruits",
};

export const productsByCategory = (category: ProductCategory) =>
  products.filter((p) => p.category === category);

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
