import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/content/pages";
import { site } from "@/content/site";

export function Intro() {
  const copy = homeCopy.intro;
  return (
    <section aria-labelledby="intro-heading" className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="reveal">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2
            id="intro-heading"
            className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
          >
            {copy.title}
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-muted">{copy.body}</p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary"
          >
            <span className="link-draw">{copy.link}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="reveal relative">
          <Photo
            src={site.photos.about.src}
            alt={site.photos.about.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/5] rounded-panel sm:aspect-[4/3] md:aspect-[4/5]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 -z-10 size-40 rounded-panel bg-highlight/25 blur-2xl"
          />
        </div>
      </Container>
    </section>
  );
}
