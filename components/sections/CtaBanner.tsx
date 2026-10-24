import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { homeCopy } from "@/content/pages";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function CtaBanner({
  title = homeCopy.cta.title,
  body = homeCopy.cta.body,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <Container>
        <div className="surface-deep bg-mesh reveal relative isolate overflow-hidden rounded-panel px-6 py-14 text-center text-on-deep sm:px-12 sm:py-20">
          <div aria-hidden="true" className="grain absolute inset-0 -z-10" />
          <h2
            id="cta-heading"
            className="mx-auto max-w-2xl text-4xl font-bold text-on-deep sm:text-5xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-on-deep/85">
            {body} {site.pricingNote}.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={quoteCta.href} variant="accent" size="lg" arrow>
              {quoteCta.label}
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              size="lg"
            >
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
