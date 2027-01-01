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
      <Container className="pt-5 pb-12 sm:pt-6 sm:pb-16">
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
        <h1 className="mt-8 text-4xl leading-display font-medium tracking-tight sm:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl text-lg text-muted">{children}</div>
        )}
      </Container>
    </div>
  );
}
