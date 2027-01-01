import { Container } from "@/components/layout/Container";
import { CtaPanel } from "@/components/sections/CtaPanel";
import { NoteBox } from "@/components/sections/NoteBox";
import { PageHeader } from "@/components/sections/PageHeader";
import {
  ProductBrowser,
  type BrowserGroup,
} from "@/components/sections/ProductBrowser";
import { ProductCard } from "@/components/sections/ProductCard";
import { productsCopy } from "@/content/pages";
import { categories, productsInCategory } from "@/content/products";
import { searchText } from "@/lib/product-search";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: productsCopy.title,
  description: productsCopy.seo.description,
  path: "/products",
});

// Cards render on the server; the browser only filters which ones show.
const groups: BrowserGroup[] = categories.map((category) => ({
  id: category.id,
  label: category.label,
  items: productsInCategory(category.id).map((product) => ({
    slug: product.slug,
    search: searchText(product),
    card: <ProductCard product={product} />,
  })),
}));

export default function ProductsPage() {
  return (
    <>
      <PageHeader title={productsCopy.title}>
        <p>{productsCopy.intro}</p>
      </PageHeader>

      <Container className="pt-10 sm:pt-14">
        <ProductBrowser groups={groups} />
        <NoteBox className="mt-16 sm:mt-20" />
      </Container>

      <CtaPanel />
    </>
  );
}
