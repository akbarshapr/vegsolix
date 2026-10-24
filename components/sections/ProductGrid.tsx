import { ProductCard } from "@/components/sections/ProductCard";
import { Tabs } from "@/components/ui/Tabs";
import { productsCopy } from "@/content/pages";
import {
  categoryLabels,
  productsByCategory,
  type ProductCategory,
} from "@/content/products";

const categories: ProductCategory[] = ["vegetable", "fruit"];

/** Vegetables / Fruits tabs. `limit` shows a featured subset (home page). */
export function ProductGrid({
  limit,
  className,
}: {
  limit?: number;
  className?: string;
}) {
  const tabs = categories.map((category) => ({
    id: category,
    label: categoryLabels[category],
    content: (
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {productsByCategory(category)
          .slice(0, limit)
          .map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
      </ul>
    ),
  }));

  return (
    <Tabs tabs={tabs} label={productsCopy.tabsLabel} className={className} />
  );
}
