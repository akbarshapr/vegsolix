import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { QuoteFormWithParams } from "@/components/forms/QuoteFormWithParams";
import { Container } from "@/components/layout/Container";
import { ContactCard } from "@/components/sections/ContactCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { quoteCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: quoteCopy.title,
  description: quoteCopy.seo.description,
  path: "/request-a-quote",
});

/** The quote form plus direct phone, WhatsApp and email links and the address. */
export default function RequestQuotePage() {
  return (
    <>
      <PageHeader title={quoteCopy.title}>
        <p>{quoteCopy.intro}</p>
      </PageHeader>

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(20rem,1fr)] lg:gap-16">
        <div>
          {/* The static HTML ships the empty form; the browser fills in the enquiry list. */}
          <Suspense fallback={<QuoteForm />}>
            <QuoteFormWithParams />
          </Suspense>
        </div>

        <ContactCard className="lg:sticky lg:top-24" />
      </Container>
    </>
  );
}
