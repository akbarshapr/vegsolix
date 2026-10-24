import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { RouteLine } from "@/components/sections/RouteLine";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { quoteCta } from "@/content/nav";
import { homeCopy } from "@/content/pages";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-3 pt-3 sm:px-4">
      <div className="surface-deep bg-mesh relative isolate -mt-[4.75rem] overflow-hidden rounded-panel pt-[4.75rem] text-on-deep lg:-mt-[5.25rem] lg:pt-[5.25rem]">
        <Photo
          src={site.photos.hero.src}
          alt=""
          priority
          placeholder={false}
          className="absolute inset-0 -z-20 opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-deep/90 via-deep/60 to-transparent"
        />
        <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

        <Container className="grid items-center gap-12 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.4fr_1fr] lg:pt-24 lg:pb-32">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-pill border border-on-deep/20 bg-on-deep/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-md">
              <MapPin aria-hidden="true" className="size-4 text-highlight" />
              {site.address.locality}, {site.address.region},{" "}
              {site.address.country}
            </p>
            <h1
              id="hero-heading"
              className="mt-6 animate-fade-up text-5xl leading-[1.02] font-extrabold tracking-tight text-on-deep [animation-delay:80ms] sm:text-6xl lg:text-7xl"
            >
              {site.headline.line1}
              <span className="block bg-linear-to-r from-highlight via-highlight to-accent bg-clip-text text-transparent">
                {site.headline.line2}
              </span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg text-on-deep/85 [animation-delay:160ms] sm:text-xl">
              {homeCopy.hero.intro}
            </p>
            <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <ButtonLink href={quoteCta.href} variant="accent" size="lg" arrow>
                {homeCopy.hero.primaryCta}
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(
                  `Hello ${site.name}, I'd like to enquire about your products.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="glass"
                size="lg"
              >
                {homeCopy.hero.secondaryCta}
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </div>

          <div className="animate-fade-up rounded-panel border border-on-deep/15 bg-on-deep/5 p-6 backdrop-blur-md [animation-delay:320ms] sm:p-8">
            <RouteLine />
            <p className="mt-4 text-center text-sm text-on-deep/70">
              {homeCopy.hero.routeCaption}
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
