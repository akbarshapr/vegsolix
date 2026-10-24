import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContactList } from "@/components/layout/ContactList";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { footerNav, quoteCta } from "@/content/nav";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-4">
      <div className="surface-deep bg-mesh relative isolate overflow-hidden rounded-panel pt-16 pb-24 text-on-deep sm:pb-10">
        <div aria-hidden="true" className="grain absolute inset-0 -z-10" />
        <Container className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.4fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-on-deep/80">{site.description}</p>
            <ButtonLink
              href={quoteCta.href}
              variant="accent"
              arrow
              className="mt-6"
            >
              {quoteCta.label}
            </ButtonLink>
          </div>

          <nav aria-labelledby="footer-nav-heading">
            <h2
              id="footer-nav-heading"
              className="text-sm font-semibold tracking-widest text-highlight uppercase"
            >
              Pages
            </h2>
            <ul className="mt-5 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-draw text-on-deep/85 hover:text-on-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-widest text-highlight uppercase">
              Contact
            </h2>
            <ContactList tone="light" className="mt-5 text-on-deep/85" />
          </div>
        </Container>

        {/* Oversized wordmark — decorative */}
        <Container aria-hidden="true" className="mt-16 overflow-hidden">
          <p className="font-heading text-[18vw] leading-[0.8] font-extrabold tracking-tighter text-on-deep/[0.06] select-none lg:text-[13.5rem]">
            {site.wordmark.primary}
          </p>
        </Container>

        <Container className="mt-6 flex flex-col gap-2 border-t border-on-deep/15 pt-6 text-sm text-on-deep/65 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.pricingNote}</p>
        </Container>
      </div>
    </footer>
  );
}
