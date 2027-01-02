"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { controlClasses } from "@/components/ui/Field";
import { quoteCta } from "@/content/nav";
import { productsCopy } from "@/content/pages";
import type { CategoryId } from "@/content/products";
import { cn } from "@/lib/cn";
import { matchesQuery } from "@/lib/product-search";

export type BrowserItem = { slug: string; search: string; card: ReactNode };
export type BrowserGroup = {
  id: CategoryId;
  label: string;
  items: BrowserItem[];
};

/**
 * Category filter and search over server-rendered product cards. The static
 * HTML shows every group and card, so the page works before JavaScript
 * loads and /products#<group> links land on the right group.
 */
export function ProductBrowser({ groups }: { groups: BrowserGroup[] }) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const copy = productsCopy;

  const visible = groups
    .filter((g) => category === "all" || g.id === category)
    .map((g) => ({
      ...g,
      items: g.items.filter((item) => matchesQuery(item.search, query)),
    }))
    .filter((g) => g.items.length > 0);
  const shown = visible.reduce((n, g) => n + g.items.length, 0);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const reset = () => {
    setQuery("");
    setCategory("all");
    searchRef.current?.focus();
  };

  const filters: { id: CategoryId | "all"; label: string; count: number }[] = [
    { id: "all", label: copy.allLabel, count: total },
    ...groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length })),
  ];

  return (
    <div>
      {/* One toolbar: search on top, the group chips below it (they fit on
          one row on wide screens), the result count along the foot. */}
      <div className="rounded-panel border border-border p-4 sm:p-6">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="max-w-xl"
        >
          <label
            htmlFor="product-search"
            className="mb-2 block text-md font-medium"
          >
            {copy.searchLabel}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
            />
            <input
              ref={searchRef}
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-describedby="product-search-hint"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={60}
              className={cn(
                controlClasses,
                "rounded-pill pr-14 pl-11 [&::-webkit-search-cancel-button]:appearance-none",
              )}
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
                className="absolute top-1/2 right-0.5 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-pill text-muted transition-colors duration-150 hover:bg-subtle hover:text-heading"
              >
                <X aria-hidden="true" className="size-5" />
                <span className="sr-only">{copy.clearSearch}</span>
              </button>
            )}
          </div>
          <p id="product-search-hint" className="mt-2 text-sm text-muted">
            {copy.searchHint}
          </p>
        </form>

        <div
          role="group"
          aria-labelledby="product-filter-label"
          className="mt-6"
        >
          <p id="product-filter-label" className="mb-2 text-md font-medium">
            {copy.filterLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(f.id)}
                  className={cn(
                    // 40px chips; ::before makes the tap area 44px.
                    "relative inline-flex min-h-10 items-center gap-2 rounded-pill border pr-2 pl-4 text-md font-medium transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-0.5",
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-surface text-ink hover:border-heading",
                  )}
                >
                  {f.label}
                  <span
                    className={cn(
                      "min-w-6 rounded-pill px-1.5 text-center text-sm tabular-nums",
                      active ? "bg-on-primary/15" : "bg-subtle text-muted",
                    )}
                  >
                    <span className="sr-only">(</span>
                    {f.count}
                    <span className="sr-only">)</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 border-t border-border pt-4 md:flex-row md:items-center md:justify-between md:gap-4">
          <p role="status" className="text-md font-medium text-ink">
            {copy.resultCount(shown)}
          </p>
          <p className="text-sm text-muted">{copy.seasonNote}</p>
        </div>
      </div>

      {shown === 0 ? (
        <div className="mt-8 rounded-card bg-subtle p-6 sm:p-8">
          <h2 className="text-subtitle font-medium">
            {copy.empty.title(query.trim())}
          </h2>
          <p className="mt-2 max-w-2xl text-muted">{copy.empty.body}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className={buttonClasses({ variant: "secondary" })}
            >
              <X aria-hidden="true" className="size-5" />
              {copy.empty.clear}
            </button>
            <Link href={quoteCta.href} className={buttonClasses()}>
              {copy.empty.ask}
            </Link>
          </div>
        </div>
      ) : (
        visible.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="mt-12 sm:mt-16"
          >
            <h2
              id={`${group.id}-heading`}
              className="text-subtitle font-medium"
            >
              {group.label}
            </h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.slug}>{item.card}</li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
