"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "@/components/forms/QuoteForm";

/**
 * Prefills the product from `?product=<slug>`. Must sit inside <Suspense>:
 * search params are only known in the browser on a static export.
 */
export function QuoteFormWithParams() {
  const product = useSearchParams().get("product") ?? "";
  return <QuoteForm key={product} initialProduct={product} />;
}
