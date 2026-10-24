import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fullAddress, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { mailtoUrl } from "@/lib/mailto";
import { whatsappUrl } from "@/lib/whatsapp";

/** Phone, WhatsApp, email and address. Used in the footer, contact and quote pages. */
export function ContactList({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const iconClass = cn(
    "mt-0.5 size-5 shrink-0",
    tone === "dark" ? "text-primary" : "text-highlight",
  );
  const linkClass = "underline-offset-4 hover:underline";
  return (
    <ul className={cn("space-y-3", className)}>
      <li className="flex gap-3">
        <Phone aria-hidden="true" className={iconClass} />
        <a href={`tel:${site.contact.phoneE164}`} className={linkClass}>
          <span className="sr-only">Phone: </span>
          {site.contact.phoneDisplay}
        </a>
      </li>
      <li className="flex gap-3">
        <MessageCircle aria-hidden="true" className={iconClass} />
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          WhatsApp {site.contact.phoneDisplay}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </li>
      <li className="flex gap-3">
        <Mail aria-hidden="true" className={iconClass} />
        <a href={mailtoUrl()} className={cn(linkClass, "break-all")}>
          <span className="sr-only">Email: </span>
          {site.contact.email}
        </a>
      </li>
      <li className="flex gap-3">
        <MapPin aria-hidden="true" className={iconClass} />
        <address className="not-italic">{fullAddress}</address>
      </li>
    </ul>
  );
}
