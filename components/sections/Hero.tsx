import { Container } from "@/components/layout/Container";
import { ExportGlobe } from "@/components/sections/ExportGlobe";
import { TrustPoints } from "@/components/sections/TrustPoints";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { quoteCta } from "@/content/nav";
import { common, homeCopy } from "@/content/pages";

/** The title with its accent words (`titleAccent`) in green. */
function Title({ text, accent }: { text: string; accent: string }) {
  const at = text.indexOf(accent);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="whitespace-nowrap text-positive">{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

/**
 * Home page hero: what is supplied, by whom and to whom, and the two
 * actions; beside it (below on small screens) a globe with curves fanning
 * out from Kerala; underneath, the PDF's three trust points in a row.
 * On wide screens it fills the first screen below the header (h-20), with
 * the trust points along its foot, so the next section starts on scroll.
 */
export function Hero() {
  const { hero } = homeCopy;
  return (
    <section
      aria-labelledby="hero-heading"
      className="lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col"
    >
      <Container className="flex flex-1 flex-col pt-10 pb-section sm:pt-14 lg:pt-12">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-5 text-display font-medium">
              <Title text={hero.title} accent={hero.titleAccent} />
            </h1>
            <p className="mt-6 text-lead text-muted">{hero.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteCta.href} size="lg" arrow>
                {quoteCta.label}
              </ButtonLink>
              <ButtonLink href="/products" size="lg" variant="secondary">
                {common.viewProducts}
              </ButtonLink>
            </div>
          </div>
          <ExportGlobe />
        </div>
        <TrustPoints label={homeCopy.trustLabel} className="mt-14 lg:mt-12" />
      </Container>
    </section>
  );
}
