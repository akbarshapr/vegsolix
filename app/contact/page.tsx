import { PageTransition } from "@/components/layout/PageTransition";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { contactCopy } from "@/content/pages";
import { fullAddress, site } from "@/content/site";
import { mailtoUrl } from "@/lib/mailto";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: contactCopy.title,
  description: contactCopy.intro,
  path: "/contact",
});

type Method = {
  icon: LucideIcon;
  title: string;
  value: string;
  href: string;
  action: string;
  external?: boolean;
};

const methods: Method[] = [
  {
    icon: Phone,
    title: "Phone",
    value: site.contact.phoneDisplay,
    href: `tel:${site.contact.phoneE164}`,
    action: "Call us",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: site.contact.phoneDisplay,
    href: whatsappUrl(
      `Hello ${site.name}, I'd like to enquire about your products.`,
    ),
    action: "Chat on WhatsApp",
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    value: site.contact.email,
    href: mailtoUrl(),
    action: "Send an email",
  },
];

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader title={contactCopy.title}>
        <p>{contactCopy.intro}</p>
      </PageHeader>

      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {methods.map(
            ({ icon: Icon, title, value, href, action, external }) => (
              <li
                key={title}
                className="reveal flex flex-col rounded-card border border-border bg-surface p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
              >
                <Icon
                  aria-hidden="true"
                  className="size-8 text-primary"
                  strokeWidth={1.75}
                />
                <h2 className="mt-4 text-xl font-bold">{title}</h2>
                <p className="mt-1 flex-1 break-all text-muted">{value}</p>
                <ButtonLink
                  href={href}
                  variant="outline"
                  className="mt-5 self-start"
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {action}
                  {external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </ButtonLink>
              </li>
            ),
          )}
        </ul>

        <section
          aria-labelledby="address-heading"
          className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr]"
        >
          <div>
            <h2
              id="address-heading"
              className="flex items-center gap-2 text-2xl font-bold"
            >
              <MapPin aria-hidden="true" className="size-6 text-primary" />
              Address
            </h2>
            <address className="mt-4 text-lg not-italic">
              {site.name}
              <br />
              {site.address.streetAddress}
              <br />
              {site.address.locality}, {site.address.district}
              <br />
              {site.address.region} – {site.address.postalCode}
              <br />
              {site.address.country}
            </address>
            <ButtonLink href={quoteCta.href} className="mt-6">
              {quoteCta.label}
            </ButtonLink>
          </div>
          <iframe
            src={mapSrc}
            title={contactCopy.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="reveal aspect-[4/3] w-full rounded-panel border border-border shadow-soft md:aspect-[16/9]"
          />
        </section>
      </Container>
    </PageTransition>
  );
}
