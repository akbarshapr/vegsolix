"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { NavLink } from "@/components/layout/NavLink";
import { mainNav, quoteCta } from "@/content/nav";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
        className="relative inline-flex size-12 items-center justify-center rounded-pill text-heading transition-colors hover:bg-subtle"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {/* Two bars that morph into an X */}
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={cn(
              "absolute left-0 h-0.5 w-5 rounded-pill bg-current transition-all duration-300 ease-out-expo",
              open ? "top-1.25 rotate-45" : "top-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-0.5 w-5 rounded-pill bg-current transition-all duration-300 ease-out-expo",
              open ? "top-1.25 -rotate-45" : "top-2.5",
            )}
          />
        </span>
      </button>

      {/* grid-rows 0fr → 1fr animates height without measuring it */}
      <div
        id="mobile-nav"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full mt-2 grid transition-[grid-template-rows,opacity,translate] duration-400 ease-out-expo",
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none -translate-y-2 grid-rows-[0fr] opacity-0",
        )}
      >
        <nav
          aria-label="Main"
          className="overflow-hidden rounded-card border border-border bg-surface/95 shadow-lift backdrop-blur-xl"
        >
          <ul className="flex flex-col p-3">
            {mainNav.map((item, i) => (
              <li
                key={item.href}
                className={cn(
                  "transition-all duration-500 ease-out-expo",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0",
                )}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              >
                <NavLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-control px-4 py-3.5 font-heading text-xl font-semibold text-heading hover:bg-subtle"
                  activeClassName="bg-subtle text-primary"
                >
                  {item.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-primary/60"
                  />
                </NavLink>
              </li>
            ))}
            <li className="mt-2">
              <NavLink
                href={quoteCta.href}
                onClick={() => setOpen(false)}
                className={buttonClasses({ size: "lg", className: "w-full" })}
              >
                {quoteCta.label}
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
