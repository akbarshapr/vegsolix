import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { productsCopy } from "@/content/pages";
import { categoryLabels, type Product } from "@/content/products";

/** Whole card is clickable via a stretched link; hover lifts the card and zooms the photo. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-700 ease-out-expo group-hover:scale-105">
          <Photo
            src={product.image}
            alt={product.imageAlt}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            fallbackIcon={product.category}
            className="aspect-[4/3]"
          />
        </div>
        <span className="absolute top-3 left-3 rounded-pill bg-surface/85 px-2.5 py-1 text-xs font-semibold text-primary backdrop-blur">
          {categoryLabels[product.category].replace(/s$/, "")}
        </span>
      </div>
      <div className="flex flex-1 items-end justify-between gap-4 p-5">
        <div>
          <h3 className="text-xl font-bold">{product.name}</h3>
          <p className="mt-1.5 text-muted">{product.short}</p>
        </div>
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-pill border border-border text-primary transition-all duration-300 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <Link
        href={`/request-a-quote?product=${product.slug}`}
        className="absolute inset-0 rounded-card"
        aria-label={`${productsCopy.enquire} about ${product.name}`}
      />
    </article>
  );
}
