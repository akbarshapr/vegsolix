import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { common } from "@/content/pages";
import { fullAddress, mapsUrl, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { mailtoUrl } from "@/lib/mailto";
import { whatsappGreeting, whatsappUrl } from "@/lib/whatsapp";

/**
 * Phone, WhatsApp, email and address, all built from content/site.ts.
 * Used in the footer and on the quote page.
 */
export function ContactList({
  showMapLink = false,
  className,
}: {
  showMapLink?: boolean;
  className?: string;
}) {
  const iconClass = "mt-0.5 size-5 shrink-0 text-muted";
  const linkClass =
    "inline-flex min-h-11 items-center underline decoration-border-strong decoration-1 underline-offset-4 hover:decoration-current";
  return (
    <ul className={cn("space-y-1", className)}>
      <li className="flex gap-3">
        <Phone aria-hidden="true" className={cn(iconClass, "mt-3")} />
        <a href={site.contact.phoneHref} className={linkClass}>
          <span className="sr-only">{common.phone}: </span>
          {site.contact.phoneDisplay}
        </a>
      </li>
      <li className="flex gap-3">
        <MessageCircle aria-hidden="true" className={cn(iconClass, "mt-3")} />
        <a
          href={whatsappUrl(whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {common.whatsapp} {site.contact.phoneDisplay}
          <span className="sr-only">{common.newTab}</span>
        </a>
      </li>
      <li className="flex gap-3">
        <Mail aria-hidden="true" className={cn(iconClass, "mt-3")} />
        <a href={mailtoUrl()} className={cn(linkClass, "break-all")}>
          <span className="sr-only">{common.email}: </span>
          {site.contact.email}
        </a>
      </li>
      <li className="flex gap-3 py-2.5">
        <MapPin aria-hidden="true" className={iconClass} />
        <div>
          <span className="sr-only">{common.address}: </span>
          <address className="not-italic">{fullAddress}</address>
          {showMapLink && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {common.openMaps}
              <span className="sr-only">{common.newTab}</span>
            </a>
          )}
        </div>
      </li>
    </ul>
  );
}
