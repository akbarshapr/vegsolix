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
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end">
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="product-search" className="mb-1.5 block font-medium">
            {copy.searchLabel}
          </label>
          <p id="product-search-hint" className="mb-1.5 text-sm text-muted">
            {copy.searchHint}
          </p>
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
              aria-describedby="product-search-hint"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={60}
              className={cn(controlClasses, "rounded-pill pl-11")}
            />
          </div>
        </form>

        <div role="group" aria-labelledby="product-filter-label">
          <p id="product-filter-label" className="mb-1.5 font-medium">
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
                    "inline-flex min-h-11 items-center gap-1.5 rounded-pill border px-4 text-sm font-medium transition-colors duration-150",
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border-strong bg-surface text-ink hover:border-heading",
                  )}
                >
                  {f.label}
                  <span className={active ? "text-on-primary" : "text-muted"}>
                    ({f.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 md:flex-row md:items-center md:justify-between">
        <p role="status" className="text-sm font-medium text-ink">
          {copy.resultCount(shown)}
        </p>
        <p className="text-sm text-muted">{copy.seasonNote}</p>
      </div>

      {shown === 0 ? (
        <div className="mt-8 rounded-card bg-subtle p-6 sm:p-8">
          <h2 className="text-xl font-medium">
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
              className="text-2xl font-medium tracking-tight"
            >
              {group.label}
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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
