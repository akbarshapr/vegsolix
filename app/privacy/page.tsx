import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { privacyCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: privacyCopy.title,
  description: privacyCopy.seo.description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title={privacyCopy.title}>
        <p>{privacyCopy.intro}</p>
      </PageHeader>

      <Container className="py-section">
        {/* Wide screens: each title on the left, its text on the right. */}
        <div className="divide-y divide-border">
          {privacyCopy.sections.map((section) => (
            <section
              key={section.title}
              className="py-8 first:pt-0 last:pb-0 sm:py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16"
            >
              <h2 className="text-subtitle font-medium">{section.title}</h2>
              <div className="mt-3 space-y-3 text-muted lg:mt-0 lg:text-lg">
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
