import { Container } from "@/components/layout/Container";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { CtaPanel } from "@/components/sections/CtaPanel";
import { Hero } from "@/components/sections/Hero";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { ProductCard } from "@/components/sections/ProductCard";
import { WhyBuyers } from "@/components/sections/WhyBuyers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { homeCopy } from "@/content/pages";
import { featuredProducts } from "@/content/products";
import { pageMetadata } from "@/lib/seo";
import { jsonLdString, organizationJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  description: homeCopy.seo.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd()) }}
      />
      <Hero />

      <section aria-labelledby="categories-heading" className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            id="categories-heading"
            eyebrow={homeCopy.categories.eyebrow}
            title={homeCopy.categories.title}
          >
            <p>{homeCopy.categories.body}</p>
          </SectionHeading>
          <div className="mt-10 sm:mt-12">
            <CategoryCards linkPrefix={homeCopy.categories.linkPrefix} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="featured-heading" className="pb-16 sm:pb-24">
        <Container>
          <SectionHeading
            id="featured-heading"
            eyebrow={homeCopy.featured.eyebrow}
            title={homeCopy.featured.title}
            action={
              <TextLink href="/products">{homeCopy.featured.link}</TextLink>
            }
          >
            <p>{homeCopy.featured.body}</p>
          </SectionHeading>
          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {/* Phones show the first three; "View all products" sits above. */}
            {featuredProducts.map((product, i) => (
              <li
                key={product.slug}
                className={i >= 3 ? "max-sm:hidden" : undefined}
              >
                <ProductCard product={product} variant="compact" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="why-heading"
        className="bg-subtle py-16 sm:py-24"
      >
        <Container>
          <WhyBuyers />
        </Container>
      </section>

      <section aria-labelledby="steps-heading" className="pt-16 sm:pt-24">
        <Container>
          <SectionHeading
            id="steps-heading"
            eyebrow={homeCopy.steps.eyebrow}
            title={homeCopy.steps.title}
            action={
              <TextLink href="/how-to-order">{homeCopy.steps.link}</TextLink>
            }
          />
          <OrderSteps variant="brief" className="mt-10 sm:mt-12" />
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
