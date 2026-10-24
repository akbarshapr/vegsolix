import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLink } from "@/components/layout/NavLink";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, quoteCta } from "@/content/nav";

/**
 * Floating glass header. `site-header` keeps it still during page
 * transitions; `header-scroll` adds elevation as the page scrolls.
 */
export function Header() {
  return (
    <header
      className="sticky top-0 z-40 px-3 pt-3 sm:px-4"
      style={{ viewTransitionName: "site-header" }}
    >
      <Container className="header-scroll relative flex h-16 items-center justify-between gap-6 rounded-pill border border-border/80 bg-surface/75 pr-2 pl-5 backdrop-blur-xl sm:pr-2 sm:pl-6 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="rounded-pill px-4 py-2 font-semibold text-ink/80 transition-colors duration-200 hover:bg-subtle hover:text-heading"
                  activeClassName="bg-subtle text-primary"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ButtonLink
            href={quoteCta.href}
            arrow
            className="hidden sm:inline-flex"
          >
            {quoteCta.label}
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
