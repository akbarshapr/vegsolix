import { Leaf } from "lucide-react";
import { products } from "@/content/products";

/** Slow ticker of product names. Static, wrapped row when motion is reduced. */
export function ProductMarquee() {
  const names = products.map((p) => p.name);
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {names.map((name) => (
        <li
          key={name}
          className="flex items-center gap-10 font-heading text-2xl font-semibold whitespace-nowrap text-heading/80 sm:text-3xl"
        >
          {name}
          <Leaf aria-hidden="true" className="size-5 text-highlight" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Products we export"
      className="overflow-hidden border-y border-border py-6 sm:py-8"
    >
      <div className="flex w-max motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap">
        {row()}
        <div className="motion-reduce:hidden">{row(true)}</div>
      </div>
    </section>
  );
}
