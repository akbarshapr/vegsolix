import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { quoteCta } from "@/content/nav";
import { common, ctaCopy } from "@/content/pages";
import { whatsappGreeting, whatsappUrl } from "@/lib/whatsapp";

/**
 * Closing call to action: the PDF's navy "Get in touch" panel, the one
 * strong block of colour on a page. Contact details follow in the footer.
 */
export function CtaPanel() {
  return (
    <section aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <Container>
        <div className="surface-deep rounded-panel bg-deep px-6 py-12 text-on-deep sm:px-12 sm:py-16 lg:px-16">
          <h2
            id="cta-heading"
            className="max-w-2xl text-3xl leading-tight font-medium tracking-tight text-on-deep sm:text-4xl"
          >
            {ctaCopy.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-on-deep/85">
            {ctaCopy.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={quoteCta.href} variant="inverse" size="lg" arrow>
              {quoteCta.label}
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl(whatsappGreeting)}
              newTab
              variant="outline-light"
              size="lg"
            >
              {common.chatOnWhatsapp}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
