"use client";

import { useSearchParams } from "next/navigation";
import { use } from "react";
import { browser } from "react-dom";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { readEnquiry } from "@/lib/enquiry-list";

/**
 * Prefills the form with the buyer's enquiry list and any `?product=<slug>`,
 * and restores the tab's saved draft. It sits inside <Suspense>, and
 * `use(browser())` keeps it out of every server render, so its first render
 * in the browser can read localStorage and sessionStorage without a hydration
 * mismatch. `useSearchParams` alone isn't enough: `next dev` renders it on the
 * server with an empty list. The HTML holds the empty fallback form.
 */
export function QuoteFormWithParams() {
  use(browser("Reads the enquiry list and the saved draft from storage."));
  const product = useSearchParams().get("product");
  const initial = [...readEnquiry(), ...(product ? [product] : [])];
  return <QuoteForm initialProducts={initial} syncEnquiry keepDraft />;
}
