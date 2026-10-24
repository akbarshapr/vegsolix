import { cn } from "@/lib/cn";

/**
 * Signature element: an illustrative Kerala → UAE route. Not a map and
 * deliberately carries no distances or transit times.
 */
export function RouteLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 170"
      role="img"
      aria-label="Illustration of a route from Kerala, India to the UAE"
      className={cn("h-auto w-full", className)}
    >
      <path
        d="M272 132 Q 180 8 52 48"
        fill="none"
        strokeWidth="2"
        strokeDasharray="2 7"
        strokeLinecap="round"
        className="stroke-on-deep/35"
      />
      <path
        d="M272 132 Q 180 8 52 48"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        className="stroke-highlight motion-safe:animate-route"
      />
      <circle cx="272" cy="132" r="7" className="fill-accent" />
      <circle
        cx="272"
        cy="132"
        r="13"
        fill="none"
        strokeWidth="1.5"
        className="stroke-accent/60"
      />
      <circle cx="52" cy="48" r="7" className="fill-highlight" />
      <text
        x="272"
        y="162"
        textAnchor="middle"
        className="fill-on-deep font-heading text-[15px] font-bold"
      >
        Kerala
      </text>
      <text
        x="52"
        y="28"
        textAnchor="middle"
        className="fill-on-deep font-heading text-[15px] font-bold"
      >
        UAE
      </text>
    </svg>
  );
}
