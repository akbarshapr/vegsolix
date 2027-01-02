import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLink } from "@/components/layout/NavLink";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, quoteCta } from "@/content/nav";
import { common } from "@/content/pages";

/**
 * Sticky header. Wide screens: the logo, the three links centred in a
 * pill-shaped group (the current page on a white chip) and the one main
 * action. Small screens: the logo, the action (from 640px) and the menu.
 * No line at the top of the page: `.site-header` (globals.css) fades in a
 * hairline and a soft shadow once the page scrolls.
 */
export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 bg-surface">
      <Container className="relative flex h-16 items-center justify-between gap-4 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Logo />

        <nav aria-label={common.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-pill border border-border bg-subtle p-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-pill px-5 text-base font-medium text-muted transition-colors duration-150 hover:text-heading"
                  activeClassName="bg-surface text-heading ring-1 ring-border"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:justify-self-end">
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
