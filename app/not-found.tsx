import { PageTransition } from "@/components/layout/PageTransition";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { notFoundCopy } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  ...pageMetadata({ title: notFoundCopy.title, path: "/404" }),
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageTransition>
      <Container className="py-24 sm:py-32">
        <p className="font-heading text-lg font-bold text-primary">404</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {notFoundCopy.title}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted">{notFoundCopy.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href={quoteCta.href} variant="outline">
            {quoteCta.label}
          </ButtonLink>
          <ButtonLink
            href={whatsappUrl()}
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp ({site.contact.phoneDisplay})
            <span className="sr-only"> (opens in a new tab)</span>
          </ButtonLink>
        </div>
      </Container>
    </PageTransition>
  );
}
