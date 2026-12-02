import Image from "next/image";
import photo from "@/assets/photo.png";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";
import { ContactForm } from "./_components/ContactForm";
import { SiteHeader } from "./_components/SiteHeader";
import { contactEmail } from "./_data/contact";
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
            Порядок у коді такий, як на телефоні: текст, фото, кнопки.
            На ширшому екрані текст і кнопки стоять ліворуч (11/16), фото праворуч (5/16 = 300 px).
          */}
          <div className={`grid gap-8 md:grid-cols-16 md:gap-x-0 md:gap-y-12 ${container}`}>
            <div className="flex flex-col items-start gap-8 md:col-span-11 md:gap-12 md:pr-16">
              <p className="text-body font-medium text-ink-muted">Graphic design background · 8+ years</p>
              <h1 id="hero-title" className="text-display-sm md:text-display">
                UX/UI designer for websites and apps that{" "}
                <span className="font-accent text-accent-word-sm italic text-highlight md:text-accent-word">explain</span> themselves.
              </h1>
              <p className="text-lead text-ink-muted">
                I help teams and businesses turn a user’s problem into a clear interface, ready to build. Open to project work and full-time roles.
              </p>
            </div>
            <Image
              src={photo}
              alt="Viktoria Lorang"
              priority
              sizes="(min-width: 768px) 300px, 100vw"
              className="aspect-portrait w-full rounded-media object-cover md:col-span-5 md:col-start-12 md:row-span-2 md:row-start-1 md:self-center"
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
            <div className="grid gap-6 md:grid-cols-3">
              {graphicProjects.map(({ slug, ...project }) => (
                <WorkCard key={slug} {...project} href={projectHref({ slug, ...project })} />
              ))}
            </div>
          </div>
        </section>

        {/* Блок «Про мене»: пункт меню веде сюди. Крок процесу роботи додамо після відповіді на питання 16 у плані. */}
        <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-4 pb-16">
          <div className={`flex flex-col gap-6 ${container}`}>
            <h2 id="about-title" className="text-section text-highlight">
              About
            </h2>
            <div className="flex max-w-prose flex-col gap-4 text-body text-ink">
              <p>
                I’m a UX/UI designer with eight years of experience in graphic design. After years of making things look
                right, I wanted to understand why they work, so I trained as a UX/UI designer and have been designing
                interfaces for websites and apps for a year.
              </p>
              <p>
                I always start with the problem: who is this for, and what is getting in their way? Every decision in my
                interfaces has a reason I can explain.
              </p>
              <p>
                I speak Swedish (C1), English (B1) and Ukrainian. I’m looking for on-site work in Karlstad, either
                project-based or full-time.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6 px-4 pb-16">
          <div className={`flex flex-col gap-8 ${container}`}>
            <h2 id="contact-title" className="text-section text-highlight">
              Want to get in touch?
              <br />
              Drop me a line
            </h2>
            <ContactForm email={contactEmail} />
          </div>
        </section>
      </main>
    </>
  );
}
