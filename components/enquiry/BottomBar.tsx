"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { buttonClasses } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { common, enquiryCopy } from "@/content/pages";
import { useEnquiryList } from "@/lib/enquiry-list";
import { whatsappUrl } from "@/lib/whatsapp";

const waHref = whatsappUrl(common.whatsappGreeting);

/**
 * Bottom-of-screen actions. With products in the enquiry list, a bar that
 * sits in the page flow (sticky, so it never hides the end of the page)
 * leads to the quote form. Otherwise a small WhatsApp button, icon-only on
 * phones so it stays clear of the hero's quote button; the footer keeps room
 * for it so it never covers the last content. Hidden on the
 * quote page, which has its own WhatsApp button and contact details.
 */
export function BottomBar() {
  const pathname = usePathname();
  const count = useEnquiryList().length;

  if (pathname === quoteCta.href) return null;

  if (count === 0) {
    return (
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-4 z-30 inline-flex size-12 items-center justify-center gap-2 rounded-pill bg-positive font-medium text-on-primary shadow-soft transition-colors duration-150 hover:bg-primary sm:right-6 sm:bottom-6 sm:size-auto sm:min-h-12 sm:px-5 print:hidden"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        <span className="max-sm:sr-only">{common.whatsapp}</span>
        <span className="sr-only">
          {" "}
          {common.chatOnWhatsapp}
          {common.newTab}
        </span>
      </a>
    );
  }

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
            className="inline-flex size-11 items-center justify-center rounded-pill bg-positive text-on-primary transition-colors duration-150 hover:bg-primary"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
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
