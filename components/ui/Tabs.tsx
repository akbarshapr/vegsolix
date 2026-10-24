"use client";

import {
  startTransition,
  useId,
  useRef,
  useState,
  ViewTransition,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type TabItem = { id: string; label: string; content: ReactNode };

type Props = { tabs: TabItem[]; label: string; className?: string };

/**
 * WAI-ARIA tabs with roving focus (Arrow keys, Home, End).
 * All panels are rendered (inactive ones `hidden`) so the static HTML
 * contains every product for search engines and no-JS visitors.
 * Switching runs in a transition so the active pill glides (shared
 * `tab-pill` view transition) and the panel crossfades (`tab-swap`).
 */
export function Tabs({ tabs, label, className }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  // View-transition names must be valid CSS identifiers.
  const vtName = `tabs-${baseId.replace(/[^a-zA-Z0-9-]/g, "")}`;

  const activate = (index: number) => startTransition(() => setActive(index));

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    activate(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="inline-flex gap-1 rounded-pill border border-border bg-surface p-1.5 shadow-soft"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => activate(i)}
            className={cn(
              "relative isolate min-h-11 rounded-pill px-6 font-semibold transition-colors duration-300",
              i === active
                ? "text-on-primary"
                : "text-ink/75 hover:text-heading",
            )}
          >
            {i === active && (
              <ViewTransition
                name={`${vtName}-pill`}
                share="tab-pill"
                default="none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-pill bg-primary"
                />
              </ViewTransition>
            )}
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-10 rounded-card focus-visible:outline-offset-8"
        >
          {i === active ? (
            <ViewTransition
              key={tab.id}
              name={`${vtName}-panel`}
              share="tab-swap"
              enter="tab-swap"
              default="none"
            >
              <div>{tab.content}</div>
            </ViewTransition>
          ) : (
            tab.content
          )}
        </div>
      ))}
    </div>
  );
}
