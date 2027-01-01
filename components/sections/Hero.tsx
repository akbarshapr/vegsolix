import { Container } from "@/components/layout/Container";
import { TrustPoints } from "@/components/sections/TrustPoints";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { quoteCta } from "@/content/nav";
import { common, homeCopy } from "@/content/pages";

/**
 * Home page hero: what is supplied, by whom and to whom, the two actions,
 * then the PDF's three trust points as a quiet row underneath.
 */
export function Hero() {
  const { hero } = homeCopy;
  return (
    <section aria-labelledby="hero-heading">
      <Container className="pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-28">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1
          id="hero-heading"
          className="mt-5 max-w-5xl text-4xl leading-display font-medium tracking-tight sm:text-5xl lg:text-6xl"
        >
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl sm:leading-relaxed">
          {hero.lead}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={quoteCta.href} size="lg" arrow>
            {quoteCta.label}
          </ButtonLink>
          <ButtonLink href="/products" size="lg" variant="secondary">
            {common.viewProducts}
          </ButtonLink>
        </div>
        <TrustPoints label={homeCopy.trustLabel} className="mt-14 sm:mt-20" />
      </Container>
    </section>
  );
}
