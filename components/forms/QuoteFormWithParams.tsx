"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { readEnquiry } from "@/lib/enquiry-list";

/**
 * Prefills the form with the buyer's enquiry list and any `?product=<slug>`.
 * It must sit inside <Suspense>: on a static export the search params are
 * only known in the browser, so this renders on the client only and can
 * read localStorage directly. The static HTML holds the empty fallback form.
 */
export function QuoteFormWithParams() {
  const product = useSearchParams().get("product");
  const initial = [...readEnquiry(), ...(product ? [product] : [])];
  return <QuoteForm initialProducts={initial} syncEnquiry />;
}
