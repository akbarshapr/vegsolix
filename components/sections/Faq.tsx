import { Plus } from "lucide-react";

/** Questions and answers using native <details>, so no JavaScript is needed. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-medium">{item.q}</h3>
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-muted transition-transform duration-150 group-open:rotate-45"
            />
          </summary>
          <p className="pr-9 pb-5 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
