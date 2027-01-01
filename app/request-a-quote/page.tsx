import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { QuoteFormWithParams } from "@/components/forms/QuoteFormWithParams";
import { Container } from "@/components/layout/Container";
import { ContactList } from "@/components/layout/ContactList";
import { PageHeader } from "@/components/sections/PageHeader";
import { quoteCopy } from "@/content/pages";
import { site } from "@/content/site";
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

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          {/* The static HTML ships the empty form; the browser fills in the enquiry list. */}
          <Suspense fallback={<QuoteForm />}>
            <QuoteFormWithParams />
          </Suspense>
        </div>

        <aside
          aria-labelledby="direct-heading"
          className="h-fit rounded-panel bg-subtle p-6 sm:p-8 lg:sticky lg:top-24"
        >
          <h2
            id="direct-heading"
            className="text-xl font-medium tracking-tight"
          >
            {quoteCopy.aside.title}
          </h2>
          <p className="mt-3 text-muted">{quoteCopy.aside.body}</p>
          <p className="mt-5 text-ink">{site.name}</p>
          <ContactList showMapLink className="mt-1 text-ink" />
          <p className="mt-5 border-t border-border pt-5 text-sm text-muted">
            {quoteCopy.aside.note}
          </p>
        </aside>
      </Container>
    </>
  );
}
