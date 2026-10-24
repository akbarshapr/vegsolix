import {
  FileText,
  Handshake,
  MapPin,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { homeCopy } from "@/content/pages";
import { whyUs } from "@/content/services";

const icons: LucideIcon[] = [MapPin, MessagesSquare, Handshake, FileText];

/** Bento grid: a dark title tile beside four point tiles. */
export function WhyUs() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="surface-deep bg-mesh reveal relative isolate flex flex-col justify-between gap-10 overflow-hidden rounded-card p-8 text-on-deep lg:row-span-2">
        <div aria-hidden="true" className="grain absolute inset-0 -z-10" />
        <div>
          <p className="text-sm font-semibold text-highlight">
            {homeCopy.why.eyebrow}
          </p>
          <h2
            id="why-heading"
            className="mt-3 text-3xl font-bold text-on-deep sm:text-4xl"
          >
            {homeCopy.why.title}
          </h2>
        </div>
        <ButtonLink
          href={quoteCta.href}
          variant="accent"
          arrow
          className="self-start"
        >
          {quoteCta.label}
        </ButtonLink>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:row-span-2">
        {whyUs.map((point, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li
              key={point.title}
              className="reveal group rounded-card border border-border bg-surface p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex size-12 items-center justify-center rounded-control bg-subtle text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary">
                <Icon
                  aria-hidden="true"
                  className="size-6"
                  strokeWidth={1.75}
                />
              </span>
              <h3 className="mt-5 text-xl font-bold">{point.title}</h3>
              <p className="mt-2 text-muted">{point.body}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
