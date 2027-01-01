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

      <Container className="py-16 sm:py-24">
        <div className="max-w-3xl space-y-10">
          {privacyCopy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-medium tracking-tight sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-muted">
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
