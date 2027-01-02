import { TextLink } from "@/components/ui/TextLink";
import { categories, categorySummary } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * The four product groups on alternating pale-blue and pale-green cards,
 * echoing the PDF's alternating category colours. The whole card links to
 * its group on the Products page (the link's ::after covers the card).
 */
export function CategoryCards({ linkPrefix }: { linkPrefix: string }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
      {categories.map((category, i) => {
        const blue = i % 2 === 0;
        return (
          <li
            key={category.id}
            className={cn(
              "relative flex flex-col rounded-card border border-transparent p-6 transition-colors duration-150 hover:border-border-strong sm:p-7 xl:p-6",
              blue ? "bg-subtle" : "bg-subtle-green",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "text-3xl leading-none font-medium tracking-tight tabular-nums",
                blue ? "text-link" : "text-positive",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-subtitle font-medium sm:mt-8">
              {category.label}
            </h3>
            <p className="mt-2 flex-1 text-md text-muted">
              {categorySummary(category)}
            </p>
            <TextLink
              href={`/products#${category.id}`}
              className="mt-5 self-start text-md after:absolute after:inset-0 after:rounded-card"
            >
              {linkPrefix} {category.label.toLowerCase()}
            </TextLink>
          </li>
        );
      })}
    </ul>
  );
}
