import {
  MessagesSquare,
  Package,
  SearchCheck,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/content/services";

const icons: Record<Service["icon"], LucideIcon> = {
  sprout: Sprout,
  "search-check": SearchCheck,
  package: Package,
  "messages-square": MessagesSquare,
};

export function ServicesGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((service) => {
        const Icon = icons[service.icon];
        return (
          <li
            key={service.title}
            className="reveal group rounded-card border border-border bg-surface p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="flex size-14 items-center justify-center rounded-control bg-subtle text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary">
              <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
            </span>
            <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>
            <p className="mt-2 text-lg text-muted">{service.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
