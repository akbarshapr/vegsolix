import { CalendarDays } from "lucide-react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { Photo } from "@/components/ui/Photo";
import { SeasonStrip } from "@/components/ui/SeasonStrip";
import { productsCopy } from "@/content/pages";
import { productName, productNumber, type Product } from "@/content/products";
import { availabilityText } from "@/lib/availability";

/**
 * Catalogue card. Works without a photo; shows one only if the product has it.
 * - "full" (Products page): catalogue number, description, then min. order,
 *   packing and availability, with the month strip under the availability.
 * - "compact" (home page): name, one availability line and the button.
 */
export function ProductCard({
  product,
  headingLevel = "h3",
  variant = "full",
}: {
  product: Product;
  headingLevel?: "h2" | "h3";
  variant?: "full" | "compact";
}) {
  const Heading = headingLevel;
  const name = productName(product);
  const { card } = productsCopy;
  const availability = availabilityText(product.availability);
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface p-5 sm:p-6">
      {product.image && (
        <Photo
          src={product.image.src}
          alt={product.image.alt}
          sizes="(min-width: 1280px) 25rem, (min-width: 768px) 50vw, 100vw"
          className="mb-5 aspect-[4/3] rounded-control"
        />
      )}

      {variant === "full" ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <Heading className="text-lg leading-snug font-medium">
              {name}
            </Heading>
            {/* Catalogue number from the PDF; decorative, so hidden from screen readers. */}
            <span
              aria-hidden="true"
              className="pt-0.5 text-sm text-muted tabular-nums"
            >
              {productNumber(product)}
            </span>
          </div>
          <p className="mt-2 text-[0.9375rem] text-muted">
            {product.description}
          </p>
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
          <Heading className="text-lg leading-snug font-medium">{name}</Heading>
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
    </article>
  );
}
