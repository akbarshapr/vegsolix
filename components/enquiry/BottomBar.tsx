"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { quoteCta } from "@/content/nav";
import { common, enquiryCopy } from "@/content/pages";
import { cn } from "@/lib/cn";
import { useEnquiryList } from "@/lib/enquiry-list";
import { whatsappUrl } from "@/lib/whatsapp";

const waHref = whatsappUrl(common.whatsappGreeting);

/**
 * The round WhatsApp button, with a small card beside it on hover or keyboard
 * focus ("Have a question? Chat with us on WhatsApp"). The card stays while
 * the pointer is over it and Escape closes it (WCAG 1.4.13); touch screens
 * never show it. The link's own name says the same, so the card is hidden
 * from screen readers.
 */
function WhatsAppButton() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (!tip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTip(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [tip]);

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setTip(true)}
      onPointerLeave={() => setTip(false)}
      className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6 print:hidden"
    >
      {/* Out of the flow, so the hidden card never blocks the page; its
          right padding bridges the gap to the button, so the pointer can
          move onto the card without it closing. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 right-full w-max -translate-y-1/2 pr-3 transition-[opacity,translate] duration-150 max-sm:hidden",
          tip ? "opacity-100" : "pointer-events-none translate-x-1 opacity-0",
        )}
      >
        <div className="rounded-card border border-border bg-surface px-4 py-2.5 whitespace-nowrap shadow-soft">
          <p className="text-md leading-snug font-medium text-heading">
            {common.whatsappTip.title}
          </p>
          <p className="text-sm text-muted">{common.whatsappTip.body}</p>
        </div>
      </div>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onFocus={(e) => e.target.matches(":focus-visible") && setTip(true)}
        onBlur={() => setTip(false)}
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-pill bg-whatsapp text-on-whatsapp shadow-soft transition-colors duration-150 hover:bg-whatsapp-hover sm:size-14"
      >
        <WhatsAppLogo className="size-6 sm:size-7" />
        <span className="sr-only">
          {common.chatOnWhatsapp}
          {common.newTab}
        </span>
      </a>
    </div>
  );
}

/**
 * Bottom-of-screen actions. With products in the enquiry list, a bar that
 * sits in the page flow (sticky, so it never hides the end of the page)
 * leads to the quote form. Otherwise a round WhatsApp button with the
 * official logo, small enough to stay clear of the hero's quote button; the
 * footer keeps room for it so it never covers the last content. Hidden on the
 * quote page, which has its own WhatsApp button and contact details.
 */
export function BottomBar() {
  const pathname = usePathname();
  const count = useEnquiryList().length;

  if (pathname === quoteCta.href) return null;

  if (count === 0) return <WhatsAppButton />;

  return (
    <div className="sticky bottom-0 z-30 border-t border-border bg-surface print:hidden">
      <Container className="flex items-center justify-between gap-3 py-2.5">
        <p className="text-sm font-medium sm:text-base">
          {enquiryCopy.count(count)}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Link href={quoteCta.href} className={buttonClasses()}>
            <span>
              {enquiryCopy.continue}
              <span className="max-sm:sr-only">
                {enquiryCopy.continueSuffix}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="size-[1.1em]" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-11 items-center justify-center rounded-pill bg-whatsapp text-on-whatsapp transition-colors duration-150 hover:bg-whatsapp-hover"
          >
            <WhatsAppLogo className="size-5" />
            <span className="sr-only">
              {common.chatOnWhatsapp}
              {common.newTab}
            </span>
          </a>
        </div>
      </Container>
    </div>
  );
}
