import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContactList } from "@/components/layout/ContactList";
import { footerNav } from "@/content/nav";
import { footerCopy } from "@/content/pages";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_1.2fr] md:gap-12 md:py-16">
        <div>
          <Image
            src={site.logo.src}
            width={site.logo.width}
            height={site.logo.height}
            alt={site.name}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm text-muted">{site.description}</p>
        </div>

        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages" className="text-sm font-medium">
            {footerCopy.pagesHeading}
          </h2>
          <ul className="mt-2">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-heading"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium">{footerCopy.contactHeading}</h2>
          <p className="mt-4 text-ink">{site.name}</p>
          <ContactList className="mt-1 text-ink" />
        </div>
      </Container>

      {/* Extra bottom padding on small screens keeps room for the WhatsApp button. */}
      <div className="border-t border-border pt-6 pb-24 text-sm text-muted sm:pb-6">
        <Container>
          <p>{footerCopy.legal}</p>
        </Container>
      </div>
    </footer>
  );
}
