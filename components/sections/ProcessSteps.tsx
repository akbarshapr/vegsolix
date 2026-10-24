import { processSteps } from "@/content/services";
import { cn } from "@/lib/cn";

/** Numbered steps joined by a connector line on wide screens. */
export function ProcessSteps({ className }: { className?: string }) {
  return (
    <ol
      className={cn(
        "relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-12 right-[12%] left-[12%] hidden h-px bg-linear-to-r from-transparent via-primary/30 to-transparent lg:block"
      />
      {processSteps.map((step, i) => (
        <li
          key={step.title}
          className="reveal group relative rounded-card border border-border bg-surface p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
        >
          <span
            aria-hidden="true"
            className="relative flex size-12 items-center justify-center rounded-pill bg-subtle font-heading text-lg font-bold text-primary ring-8 ring-surface transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 text-xl font-bold">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-2 text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
