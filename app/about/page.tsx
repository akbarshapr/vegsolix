import { PageTransition } from "@/components/layout/PageTransition";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { aboutCopy } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: aboutCopy.title,
  description: aboutCopy.intro,
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader title={aboutCopy.title}>
        <p>{aboutCopy.intro}</p>
      </PageHeader>

      <section aria-labelledby="background-heading" className="py-16 sm:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2
              id="background-heading"
              className="text-3xl font-bold tracking-tight"
            >
              {aboutCopy.background.title}
            </h2>
            <div className="mt-4 space-y-4 text-lg text-muted">
              {aboutCopy.background.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Photo
            src={site.photos.about.src}
            alt={site.photos.about.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="reveal aspect-[4/3] rounded-panel"
          />
        </Container>
      </section>

      <section
        aria-labelledby="sourcing-heading"
        className="bg-mesh-light mx-3 rounded-panel py-16 sm:mx-4 sm:py-20"
      >
        <Container>
          <h2
            id="sourcing-heading"
            className="text-3xl font-bold tracking-tight"
          >
            {aboutCopy.sourcing.title}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {aboutCopy.sourcing.points.map((point) => (
              <li
                key={point.title}
                className="reveal rounded-card border border-border bg-surface p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift"
              >
                <h3 className="text-xl font-bold">{point.title}</h3>
                <p className="mt-2 text-muted">{point.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="mission-heading"
        className="reveal py-20 sm:py-28"
      >
        <Container className="max-w-3xl text-center">
          <h2
            id="mission-heading"
            className="text-3xl font-bold tracking-tight"
          >
            {aboutCopy.mission.title}
          </h2>
          <p className="mt-4 text-xl text-muted">{aboutCopy.mission.body}</p>
        </Container>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
