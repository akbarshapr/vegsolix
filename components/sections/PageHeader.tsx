import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

/** Title band for inner pages, with breadcrumb. Holds the page's single h1. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="bg-mesh-light relative isolate -mt-[4.75rem] overflow-hidden rounded-panel pt-[4.75rem] lg:-mt-[5.25rem] lg:pt-[5.25rem]">
        <Container className="pt-12 pb-14 sm:pt-16 sm:pb-20">
          <nav aria-label="Breadcrumb" className="animate-fade-up">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="link-draw hover:text-heading">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-heading">
                {title}
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 animate-fade-up text-5xl font-extrabold tracking-tight [animation-delay:60ms] sm:text-6xl">
            {title}
          </h1>
          {children && (
            <div className="mt-5 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:120ms] sm:text-xl">
              {children}
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
