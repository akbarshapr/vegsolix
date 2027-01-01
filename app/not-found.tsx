import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { quoteCta } from "@/content/nav";
import { notFoundCopy } from "@/content/pages";

// Next.js adds <meta name="robots" content="noindex"> to the 404 page itself.
export const metadata: Metadata = {
  title: notFoundCopy.title,
  description: notFoundCopy.description,
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <Eyebrow>{notFoundCopy.code}</Eyebrow>
      <h1 className="mt-5 text-4xl leading-display font-medium tracking-tight sm:text-5xl">
        {notFoundCopy.title}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{notFoundCopy.body}</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/products" arrow>
          {notFoundCopy.products}
        </ButtonLink>
        <ButtonLink href={quoteCta.href} variant="secondary">
          {quoteCta.label}
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          {notFoundCopy.home}
        </ButtonLink>
      </div>
    </Container>
  );
}
