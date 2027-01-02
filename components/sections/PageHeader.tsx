import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { common } from "@/content/pages";

/** Title area for inner pages, with breadcrumb. Holds the page's single h1. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <Container className="pt-5 pb-14 sm:pt-6 sm:pb-20">
        <nav aria-label={common.breadcrumbLabel}>
          <ol className="flex items-center gap-1.5 text-sm text-muted">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center underline decoration-border-strong underline-offset-4 hover:text-heading hover:decoration-current"
              >
                {common.home}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-ink">
              {title}
            </li>
          </ol>
        </nav>
        {/* Wide screens: title left, introduction right, spanning the page. */}
        <div className="mt-8 sm:mt-10 lg:grid lg:grid-cols-2 lg:items-end lg:gap-16">
          <h1 className="text-display font-medium">{title}</h1>
          {children && (
            <div className="mt-5 text-lead text-muted lg:mt-0">{children}</div>
          )}
        </div>
      </Container>
    </div>
  );
}
