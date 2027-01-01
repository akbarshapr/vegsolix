import { TextLink } from "@/components/ui/TextLink";
import { categories, categorySummary } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * The four product groups. A short blue or green bar on each card echoes
 * the PDF's alternating category borders. Each links to its group on the
 * Products page.
 */
export function CategoryCards({
  linkPrefix,
  headingLevel = "h3",
}: {
  linkPrefix: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category, i) => (
        <li
          key={category.id}
          className="flex flex-col rounded-card border border-border bg-surface p-6"
        >
          <span
            aria-hidden="true"
            className={cn(
              "block h-1 w-8 rounded-pill",
              i % 2 === 0 ? "bg-rule-blue" : "bg-rule-green",
            )}
          />
          <Heading className="mt-5 text-lg font-medium">
            {category.label}
          </Heading>
          <p className="mt-2 flex-1 text-sm text-muted">
            {categorySummary(category)}
          </p>
          <TextLink
            href={`/products#${category.id}`}
            className="mt-4 self-start text-[0.9375rem]"
          >
            {linkPrefix} {category.label.toLowerCase()}
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
