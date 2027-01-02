import { Container } from "@/components/layout/Container";
import { CtaPanel } from "@/components/sections/CtaPanel";
import { Faq } from "@/components/sections/Faq";
import { NoteBox } from "@/components/sections/NoteBox";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howToOrderCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: howToOrderCopy.title,
  description: howToOrderCopy.seo.description,
  path: "/how-to-order",
});

export default function HowToOrderPage() {
  return (
    <>
      <PageHeader title={howToOrderCopy.title}>
        <p>{howToOrderCopy.intro}</p>
      </PageHeader>

      <Container className="grid gap-section pt-section lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <section aria-labelledby="steps-heading">
          <SectionHeading
            id="steps-heading"
            title={howToOrderCopy.stepsTitle}
          />
          <OrderSteps className="mt-stack" />
        </section>

        <section aria-labelledby="faq-heading">
          <SectionHeading id="faq-heading" title={howToOrderCopy.faqTitle} />
          <div className="mt-stack">
            <Faq items={howToOrderCopy.faqs} />
          </div>
          <NoteBox className="mt-12" />
        </section>
      </Container>

      <CtaPanel />
    </>
  );
}
