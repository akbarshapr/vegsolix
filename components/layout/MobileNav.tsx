"use client";

import { ChevronRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { NavLink } from "@/components/layout/NavLink";
import { mainNav, quoteCta } from "@/content/nav";
import { common } from "@/content/pages";

/**
 * Disclosure menu for small screens. Closes on Escape (focus returns to the
 * button), on a click outside, when a link is chosen, and when the page
 * changes some other way, such as the browser's Back button.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setOpen(false);
  }
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
        className="inline-flex size-12 items-center justify-center rounded-pill border border-border text-heading hover:border-border-strong hover:bg-subtle"
      >
        <span className="sr-only">
          {open ? common.menuClose : common.menuOpen}
        </span>
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Menu aria-hidden="true" className="size-6" />
        )}
      </button>

      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-surface shadow-soft"
      >
        <nav aria-label={common.mainNavLabel}>
          <ul className="mx-auto flex max-w-site flex-col px-4 pt-2 pb-5 sm:px-6">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group/item flex min-h-14 items-center justify-between gap-4 border-b border-border text-lg font-medium text-heading hover:text-link"
                  activeClassName="text-positive"
                >
                  {item.label}
                  <ChevronRight
                    aria-hidden="true"
                    className="size-5 text-muted transition-transform duration-150 group-hover/item:translate-x-0.5"
                  />
                </NavLink>
              </li>
            ))}
            <li className="mt-5">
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
