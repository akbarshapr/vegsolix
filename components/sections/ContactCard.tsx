import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { common, quoteCopy } from "@/content/pages";
import { fullAddress, mapsUrl, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { mailtoUrl } from "@/lib/mailto";
import { whatsappUrl } from "@/lib/whatsapp";

/** Round icon chip in front of each row. */
const chipClasses =
  "flex size-9 shrink-0 items-center justify-center rounded-pill bg-subtle text-heading";

/** Rows run edge to edge, so their padding is the card's. */
const rowPadding = "px-5 py-3";

/** The email with a break point after "@", so a narrow card wraps it there. */
function emailWithBreak(email: string) {
  const at = email.indexOf("@") + 1;
  if (!at) return email;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}

/** One way to reach us: icon, small label and value, the whole row a link. */
function ContactRow({
  href,
  newTab = false,
  icon,
  label,
  value,
  valueClassName,
}: {
  href: string;
  newTab?: boolean;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  valueClassName?: string;
}) {
  return (
    <li>
      <a
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(
          "group flex items-center gap-3.5 transition-colors duration-150 hover:bg-subtle/60 focus-visible:outline-offset-[-3px]",
          rowPadding,
        )}
      >
        <span aria-hidden="true" className={chipClasses}>
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-muted">
            {label}
            <span className="sr-only">: </span>
          </span>
          <span className={cn("block text-md text-heading", valueClassName)}>
            {value}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted transition-[color,translate] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-heading"
        />
        {newTab && <span className="sr-only">{common.newTab}</span>}
      </a>
    </li>
  );
}

/**
 * "Contact us directly" beside the quote form: phone, WhatsApp and email as
 * full-width rows, then the address with a map link and the price-sheet
 * note. White with a hairline border, like the form's own cards. All details
 * come from content/site.ts; the footer lists the same ones (ContactList).
 */
export function ContactCard({ className }: { className?: string }) {
  const copy = quoteCopy.aside;
  return (
    <aside
      aria-labelledby="direct-heading"
      className={cn(
        "h-fit overflow-hidden rounded-panel border border-border bg-surface",
        className,
      )}
    >
      <div className="px-5 pt-5 pb-4">
        <h2 id="direct-heading" className="text-lg font-medium">
          {copy.title}
        </h2>
        <p className="mt-1 text-sm text-muted">{copy.body}</p>
      </div>

      <ul className="divide-y divide-border border-y border-border">
        <ContactRow
          href={site.contact.phoneHref}
          icon={<Phone className="size-4.5" />}
          label={common.phone}
          value={site.contact.phoneDisplay}
        />
        <ContactRow
          href={whatsappUrl(common.whatsappGreeting)}
          newTab
          icon={<WhatsAppLogo className="size-4.5 text-whatsapp" />}
          label={common.whatsapp}
          value={site.contact.phoneDisplay}
        />
        <ContactRow
          href={mailtoUrl()}
          icon={<Mail className="size-4.5" />}
          label={common.email}
          value={emailWithBreak(site.contact.email)}
          valueClassName="[overflow-wrap:anywhere]"
        />
        <li className={cn("flex gap-3.5", rowPadding)}>
          <span aria-hidden="true" className={chipClasses}>
            <MapPin className="size-4.5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-muted">{common.address}</p>
            <address className="text-md text-heading not-italic">
              {site.name}
              <br />
              {fullAddress}
            </address>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-link underline-offset-4 before:absolute before:inset-x-0 before:-inset-y-3 hover:underline"
            >
              {common.openMaps}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">{common.newTab}</span>
            </a>
          </div>
        </li>
      </ul>

      <p className="px-5 py-4 text-xs leading-5 text-muted">{copy.note}</p>
    </aside>
  );
}
