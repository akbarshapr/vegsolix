import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyBuyers } from "@/content/pages";

/** "Why buyers work with us": the four points from the PDF, in one row. */
export function WhyBuyers({ id = "why-heading" }: { id?: string }) {
  return (
    <div>
      <SectionHeading
        id={id}
        eyebrow={whyBuyers.eyebrow}
        title={whyBuyers.title}
      />
      <ul className="mt-10 grid gap-x-8 gap-y-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {whyBuyers.points.map((point) => (
          <li key={point.title} className="border-t border-border-strong pt-5">
            <h3 className="text-lg leading-snug font-medium">{point.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-muted">{point.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
