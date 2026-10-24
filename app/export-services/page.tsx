import { PageTransition } from "@/components/layout/PageTransition";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: servicesCopy.title,
  description: servicesCopy.intro,
  path: "/export-services",
});

export default function ExportServicesPage() {
  return (
    <PageTransition>
      <PageHeader title={servicesCopy.title}>
        <p>{servicesCopy.intro}</p>
      </PageHeader>

      <section aria-labelledby="services-heading" className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            id="services-heading"
            title={servicesCopy.servicesTitle}
            className="mb-10"
          />
          <ServicesGrid />
        </Container>
      </section>

      <section
        aria-labelledby="process-heading"
        className="bg-mesh-light mx-3 rounded-panel py-16 sm:mx-4 sm:py-20"
      >
        <Container>
          <SectionHeading
            id="process-heading"
            title={servicesCopy.processTitle}
            className="mb-10"
          />
          <ProcessSteps />
        </Container>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
