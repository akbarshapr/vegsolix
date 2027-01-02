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

      <section aria-labelledby="who-heading" className="py-section">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <SectionHeading id="who-heading" title={aboutCopy.who.title} />
            <div className="max-w-3xl space-y-5 text-lead text-muted">
              {aboutCopy.who.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <TrustPoints label={aboutCopy.trustLabel} className="mt-section" />
        </Container>
      </section>

      <section aria-labelledby="why-heading" className="bg-subtle py-section">
        <Container>
          <WhyBuyers />
        </Container>
      </section>

      <section
        aria-labelledby="about-categories-heading"
        className="pt-section"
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
          <div className="mt-stack">
            <CategoryCards linkPrefix={homeCopy.categories.linkPrefix} />
          </div>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
