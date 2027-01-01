import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLink } from "@/components/layout/NavLink";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, quoteCta } from "@/content/nav";
import { common } from "@/content/pages";

/** Sticky header: logo, three links and the one main action. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <Container className="relative flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label={common.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-muted transition-colors duration-150 hover:text-heading"
                  activeClassName="text-heading underline decoration-rule-green decoration-2 underline-offset-[0.6rem]"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={quoteCta.href} className="hidden sm:inline-flex">
            {quoteCta.label}
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
