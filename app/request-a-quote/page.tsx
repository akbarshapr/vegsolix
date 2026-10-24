import { PageTransition } from "@/components/layout/PageTransition";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { ContactList } from "@/components/layout/ContactList";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { QuoteFormWithParams } from "@/components/forms/QuoteFormWithParams";
import { PageHeader } from "@/components/sections/PageHeader";
import { quoteCopy } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: quoteCopy.title,
  description: quoteCopy.intro,
  path: "/request-a-quote",
});

export default function RequestQuotePage() {
  return (
    <PageTransition>
      <PageHeader title={quoteCopy.title}>
        <p>{quoteCopy.intro}</p>
      </PageHeader>

      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[2fr_1fr]">
        <section
          aria-label="Quote request form"
          className="rounded-panel border border-border bg-surface p-6 shadow-soft sm:p-10"
        >
          {/* Static HTML ships the unfilled form; the browser swaps in the ?product= prefill. */}
          <Suspense fallback={<QuoteForm />}>
            <QuoteFormWithParams />
          </Suspense>
        </section>

        <aside
          aria-labelledby="aside-heading"
          className="bg-mesh-light h-fit rounded-panel border border-border p-7 lg:sticky lg:top-28"
        >
          <h2 id="aside-heading" className="text-xl font-bold">
            {quoteCopy.asideTitle}
          </h2>
          <ContactList className="mt-4" />
          <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
            <div>
              <dt className="font-semibold">Pricing</dt>
              <dd className="text-muted">{site.pricingNote}</dd>
            </div>
            <div>
              <dt className="font-semibold">Packing</dt>
              <dd className="text-muted">{site.packingNote}</dd>
            </div>
          </dl>
        </aside>
      </Container>
    </PageTransition>
  );
}
