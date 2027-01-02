import { CalendarDays, Sprout } from "lucide-react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { Photo } from "@/components/ui/Photo";
import { SeasonStrip } from "@/components/ui/SeasonStrip";
import { productsCopy } from "@/content/pages";
import { productName, productNumber, type Product } from "@/content/products";
import { availabilityText } from "@/lib/availability";

/** Frame shared by the photo and its placeholder, so every card lines up. */
const mediaClasses = "order-first aspect-[3/2] border-b border-border";

/**
 * Catalogue card, with the product's photo across the top (a plain
 * placeholder if it has none, so cards in a row line up).
 * - "full" (Products page): catalogue number, description, then min. order,
 *   packing and availability, with the month strip under the availability.
 * - "compact" (home page): the name, one availability line and the button.
 */
export function ProductCard({
  product,
  variant = "full",
}: {
  product: Product;
  variant?: "full" | "compact";
}) {
  const name = productName(product);
  const { card } = productsCopy;
  const availability = availabilityText(product.availability);
  const placeholder = (
    <div
      aria-hidden="true"
      className={`${mediaClasses} flex items-center justify-center bg-subtle text-border-strong`}
    >
      <Sprout className="size-8" strokeWidth={1.5} />
    </div>
  );
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {variant === "full" ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg leading-snug font-medium">{name}</h3>
              {/* Catalogue number from the PDF; decorative, so hidden from screen readers. */}
              <span
                aria-hidden="true"
                className="pt-0.5 text-sm text-muted tabular-nums"
              >
                {productNumber(product)}
              </span>
            </div>
            <p className="mt-2 text-md text-muted">{product.description}</p>
            <div className="mt-5 border-y border-border text-sm">
              <dl className="divide-y divide-border">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">{card.minOrder}</dt>
                  <dd className="text-right text-ink">{product.minOrder}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">{card.packing}</dt>
                  <dd className="text-right text-ink">{product.packing}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">{card.availability}</dt>
                  <dd className="text-right text-ink">{availability}</dd>
                </div>
              </dl>
              <SeasonStrip
                availability={product.availability}
                className="pt-1 pb-3.5"
              />
            </div>
          </>
        ) : (
          <>
            <h3 className="text-lg leading-snug font-medium">{name}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
              <span>
                <span className="sr-only">{card.availability}: </span>
                {availability}
              </span>
            </p>
          </>
        )}

        <div className="mt-auto pt-6">
          <EnquiryButton slug={product.slug} name={name} />
        </div>
      </div>
      {/* After the text in the source, so screen readers reach the name first;
          shown on top. */}
      {product.image ? (
        <Photo
          src={product.image.src}
          alt={product.image.alt}
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
          className={mediaClasses}
          fallback={placeholder}
        />
      ) : (
        placeholder
      )}
    </article>
  );
}
