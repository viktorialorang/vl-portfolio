import Image from "next/image";
import heroIllustration from "@/assets/hero-illustration.jpg";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";
import { SiteHeader } from "./_components/SiteHeader";
import { graphicProjects, projectHref, uxProjects } from "./_data/projects";

// Бокові поля сторінки на вузькому екрані. Усередині контент не ширший за max-w-content.
const container = "mx-auto w-full max-w-content";

export default function Home() {
  return (
    <>
      <SiteHeader activeHref="/" />

      <main>
        <section aria-labelledby="hero-title" className="px-4 pt-12">
          {/*
            Порядок у коді такий, як на телефоні: текст, картинка, кнопки.
            На ширшому екрані текст і кнопки стоять ліворуч (11/16), картинка праворуч (5/16 = 300 px).
          */}
          <div className={`grid gap-8 md:grid-cols-16 md:gap-x-0 md:gap-y-12 ${container}`}>
            <div className="flex flex-col items-start gap-8 md:col-span-11 md:gap-12 md:pr-16">
              <p className="text-body font-medium text-ink-muted">UX/UI designer · Graphic designer</p>
              <h1 id="hero-title" className="text-display-sm md:text-display">
                I start with the user’s problem and end with an interface that{" "}
                <span className="font-accent text-accent-word-sm italic text-highlight md:text-accent-word">explains</span> itself.
              </h1>
              <p className="text-lead text-ink-muted">
                Eight years in visual communication, now designing digital products.
              </p>
            </div>
            <Image
              src={heroIllustration}
              alt=""
              preload
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-portrait h-auto w-full rounded-media object-cover md:col-span-5 md:col-start-12 md:row-span-2 md:row-start-1 md:self-center"
            />
            <div className="flex flex-wrap items-start gap-6 md:col-span-11 md:col-start-1 md:pr-16">
              <Button href="/work" arrow>
                View my work
              </Button>
              {/* Файлу CV ще немає. Коли з'явиться: прибрати disabled і додати href та download. */}
              <Button variant="secondary" arrow disabled disabledReason="CV is coming soon.">
                Download CV
              </Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="ux-title" className="px-4 py-12">
          <div className={`flex flex-col gap-6 ${container}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="ux-title" className="text-section text-highlight">
                Selected UX/UI work
              </h2>
              <TextLink href="/work">All work</TextLink>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {uxProjects.map(({ slug, ...project }) => (
                <WorkCard key={slug} {...project} href={projectHref({ slug, ...project })} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="graphic-title" className="px-4 pb-16">
          <div className={`flex flex-col gap-6 ${container}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="graphic-title" className="text-section text-highlight">
                Graphic design
              </h2>
              <TextLink href="/work">All graphic design</TextLink>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {graphicProjects.map(({ slug, ...project }) => (
                <WorkCard key={slug} {...project} href={projectHref({ slug, ...project })} coverSize="compact" />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
