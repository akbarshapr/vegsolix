import type { CSSProperties, ReactNode } from "react";
import {
  ARCS,
  GLOBE,
  KERALA,
  LAND_DOTS,
} from "@/components/sections/export-globe-data";
import { homeCopy } from "@/content/pages";
import { cn } from "@/lib/cn";

/** Dot sizes and strengths for LAND_DOTS: edge, middle and front. */
const dotStyles = [
  { width: 2.6, opacity: 0.3 },
  { width: 3.6, opacity: 0.45 },
  { width: 4.6, opacity: 0.6 },
];

/** Kerala's pin as a share of the panel, for placing its label. */
const pin = {
  left: `${(KERALA.x / GLOBE.size) * 100}%`,
  top: `${(KERALA.y / GLOBE.size) * 100}%`,
};

function Label({
  name,
  note,
  marker,
  className,
  style,
}: {
  name: string;
  note: string;
  marker: ReactNode;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <span
      style={style}
      className={cn(
        "absolute flex items-center gap-2.5 rounded-card bg-surface py-2 pr-4 pl-3 whitespace-nowrap shadow-soft",
        className,
      )}
    >
      {marker}
      <span>
        <span className="block text-md leading-snug font-medium text-heading">
          {name}
        </span>
        <span className="block text-sm text-muted">{note}</span>
      </span>
    </span>
  );
}

/**
 * A dotted globe centred on South Asia, with curves fanning out from Kerala,
 * in place of a photo until the company's own photos exist. Decorative: the
 * hero title says the same. The curves fade out instead of ending at a
 * place, because only "the UAE and other international markets" is
 * confirmed, and there is no plane or ship, because air or sea freight is
 * not confirmed either (PLAN.md §3 Q8).
 */
export function ExportGlobe({ className }: { className?: string }) {
  const { globe } = homeCopy;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-panel border border-border bg-subtle",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${GLOBE.size} ${GLOBE.size}`}
        className="block h-auto w-full text-rule-green"
      >
        <defs>
          {ARCS.map((arc, i) => (
            <linearGradient
              key={arc.d}
              id={`globe-arc-${i}`}
              gradientUnits="userSpaceOnUse"
              x1={arc.x1}
              y1={arc.y1}
              x2={arc.x2}
              y2={arc.y2}
            >
              <stop offset="0" stopColor="currentColor" />
              <stop offset="0.35" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        <circle
          cx={GLOBE.cx}
          cy={GLOBE.cy}
          r={GLOBE.r}
          className="fill-surface stroke-border"
        />
        <g fill="none" strokeLinecap="round" className="stroke-rule-blue">
          {LAND_DOTS.map((d, i) => (
            <path
              key={i}
              d={d}
              strokeWidth={dotStyles[i].width}
              strokeOpacity={dotStyles[i].opacity}
            />
          ))}
        </g>
        <g fill="none" strokeWidth="2" strokeLinecap="round">
          {ARCS.map((arc, i) => (
            <path key={arc.d} d={arc.d} stroke={`url(#globe-arc-${i})`} />
          ))}
        </g>
        <circle
          cx={KERALA.x}
          cy={KERALA.y}
          r="18"
          className="fill-rule-green-soft"
        />
        <circle cx={KERALA.x} cy={KERALA.y} r="8" className="fill-surface" />
        <circle cx={KERALA.x} cy={KERALA.y} r="5" className="fill-rule-green" />
      </svg>

      <Label
        name={globe.markets}
        note={globe.marketsNote}
        marker={
          <span className="h-0.5 w-4 shrink-0 rounded-pill bg-rule-green" />
        }
        className="top-3 left-3 sm:top-4 sm:left-4"
      />
      {/* Below the pin, where no curve runs. */}
      <Label
        name={globe.base}
        note={globe.baseNote}
        marker={
          <span className="size-2.5 shrink-0 rounded-pill bg-rule-green" />
        }
        style={{ left: pin.left, top: `calc(${pin.top} + 1.5rem)` }}
        className="-translate-x-1/2"
      />
    </div>
  );
}
