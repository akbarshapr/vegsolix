import { Container } from "@/components/layout/Container";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { CtaPanel } from "@/components/sections/CtaPanel";
import { PageHeader } from "@/components/sections/PageHeader";
import { TrustPoints } from "@/components/sections/TrustPoints";
import { WhyBuyers } from "@/components/sections/WhyBuyers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { aboutCopy, homeCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: aboutCopy.title,
  description: aboutCopy.seo.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title={aboutCopy.title}>
        <p>{aboutCopy.intro}</p>
      </PageHeader>

      <section aria-labelledby="who-heading" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <SectionHeading id="who-heading" title={aboutCopy.who.title} />
            <div className="max-w-3xl space-y-5 text-lg text-muted">
              {aboutCopy.who.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <TrustPoints
            label={aboutCopy.trustLabel}
            className="mt-14 sm:mt-20"
          />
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

      <section
        aria-labelledby="about-categories-heading"
        className="pt-16 sm:pt-24"
      >
        <Container>
          <SectionHeading
            id="about-categories-heading"
            eyebrow={aboutCopy.categories.eyebrow}
            title={aboutCopy.categories.title}
            action={
              <TextLink href="/products">{aboutCopy.categories.link}</TextLink>
            }
          />
          <div className="mt-10 sm:mt-12">
            <CategoryCards linkPrefix={homeCopy.categories.linkPrefix} />
          </div>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
