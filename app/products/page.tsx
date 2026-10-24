import { PageTransition } from "@/components/layout/PageTransition";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { productsCopy } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: productsCopy.title,
  description: productsCopy.intro,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <PageTransition>
      <PageHeader title={productsCopy.title}>
        <p>{productsCopy.intro}</p>
        <p className="mt-2 text-base font-semibold text-ink">
          Pricing: {site.pricingNote}. Packing: {site.packingNote}.
        </p>
      </PageHeader>

      <section aria-label="Product list" className="py-12 sm:py-16">
        <Container>
          <ProductGrid />
        </Container>
      </section>

      <CtaBanner
        title="Don't see what you need?"
        body="Ask us about other Kerala produce."
      />
    </PageTransition>
  );
}
