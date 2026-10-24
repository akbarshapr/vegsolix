import { Container } from "@/components/layout/Container";
import { PageTransition } from "@/components/layout/PageTransition";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { ProductMarquee } from "@/components/sections/ProductMarquee";
import { WhyUs } from "@/components/sections/WhyUs";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Intro />
      <ProductMarquee />

      <section aria-labelledby="products-heading" className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              id="products-heading"
              eyebrow={homeCopy.products.eyebrow}
              title={homeCopy.products.title}
            >
              <p>{homeCopy.products.body}</p>
            </SectionHeading>
            <ButtonLink
              href="/products"
              variant="outline"
              arrow
              className="shrink-0 self-start md:self-auto"
            >
              {homeCopy.products.link}
            </ButtonLink>
          </div>
          <ProductGrid limit={4} className="mt-10" />
        </Container>
      </section>

      <section aria-labelledby="process-heading" className="px-3 sm:px-4">
        <div className="bg-mesh-light rounded-panel py-20 sm:py-28">
          <Container>
            <SectionHeading
              id="process-heading"
              eyebrow={homeCopy.process.eyebrow}
              title={homeCopy.process.title}
            />
            <ProcessSteps className="mt-12" />
          </Container>
        </div>
      </section>

      <section aria-labelledby="why-heading" className="pt-20 sm:pt-28">
        <Container>
          <WhyUs />
        </Container>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
