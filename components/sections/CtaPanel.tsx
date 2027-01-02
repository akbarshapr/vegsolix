import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { quoteCta } from "@/content/nav";
import { common, ctaCopy } from "@/content/pages";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Closing call to action: the PDF's navy "Get in touch" panel, the one
 * strong block of colour on a page. On wide screens the text and the two
 * buttons sit on the left and an "Include in your enquiry" checklist on the
 * right, in a faint inset card; on phones the checklist comes between the
 * text and the buttons. Contact details follow in the footer.
 */
export function CtaPanel() {
  return (
    <section aria-labelledby="cta-heading" className="py-section">
      <Container>
        {/* On wide screens the checklist spans both rows; the text sits at the
            foot of the first row and the buttons at the top of the second, so
            the two stay together beside it. */}
        <div className="surface-deep grid gap-8 rounded-panel bg-deep px-6 py-10 text-on-deep sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-x-16 lg:p-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <div className="lg:self-end">
            <h2
              id="cta-heading"
              className="text-title font-medium text-on-deep"
            >
              {ctaCopy.title}
            </h2>
            <p className="mt-3 text-lead text-on-deep/85">{ctaCopy.body}</p>
          </div>

          <div className="rounded-card border border-on-deep/15 bg-on-deep/5 p-5 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <h3 className="text-md font-medium text-on-deep">
              {ctaCopy.includeTitle}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {ctaCopy.include.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-md text-on-deep/90"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-pill bg-rule-green"
                  >
                    <Check
                      className="size-3.5 text-on-deep"
                      strokeWidth={2.5}
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:self-start">
            <ButtonLink href={quoteCta.href} variant="inverse" size="lg" arrow>
              {quoteCta.label}
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl(common.whatsappGreeting)}
              newTab
              variant="outline-light"
              size="lg"
            >
              <WhatsAppLogo className="size-5" />
              {common.chatOnWhatsapp}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
