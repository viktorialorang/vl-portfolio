import Image from "next/image";
import Link from "next/link";
import heroIllustration from "@/assets/hero-illustration.jpg";
import { Button } from "@/components/Button";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";

const uxProjects = [
  {
    title: "Plan & Travel",
    tags: "UX/UI · Mobile app · Team project",
    description: "Trip planning for groups: book, vote on stays and discuss in one app.",
    href: "/work/plan-and-travel",
  },
  {
    title: "A Kids Place",
    tags: "UX/UI · Website · Redesign",
    description: "A new childcare website: clear prices, booking in two steps.",
    href: "/work/a-kids-place",
  },
  {
    title: "Workout booking",
    tags: "UX/UI · Website · Team project",
    description: "A site for booking workouts, adapted for tablet and mobile.",
    href: "/work/workout-booking",
  },
];

const graphicProjects = [
  {
    title: "Packaging labels",
    tags: "Graphic design · Packaging",
    description: "Label design for packaging.",
    href: "/work/packaging-labels",
  },
  {
    title: "Cava branding",
    tags: "Graphic design · Branding",
    description: "Brand identity and visual style for Cava.",
    href: "/work/cava-branding",
  },
  {
    title: "Car dealership",
    tags: "Graphic design · Branding",
    description: "Branding for a car and a car dealership.",
    href: "/work/car-dealership",
  },
  {
    title: "Outdoor ads",
    tags: "Graphic design · Advertising",
    description: "Outdoor advertising design.",
    href: "/work/outdoor-ads",
  },
];

// Бокові поля сторінки на вузькому екрані. Усередині контент не ширший за max-w-content.
const container = "mx-auto w-full max-w-content";

export default function Home() {
  return (
    <>
      <header className="px-4 py-6">
        <div className={`flex flex-wrap items-center justify-between gap-4 ${container}`}>
          <Link
            href="/"
            className="rounded-control text-heading text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Viktoria Lorang
          </Link>
          {/* ml-auto тримає меню праворуч і після переносу: інакше відкрита панель виходить за край. */}
          <div className="ml-auto flex items-center gap-4 md:gap-6">
            <Navigation activeHref="/" />
            <LanguageSwitch current="en" />
          </div>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="px-4 pt-12">
          <div className={`flex flex-col gap-12 md:flex-row md:items-center md:gap-16 ${container}`}>
            <div className="flex flex-col items-start gap-8 md:flex-1 md:gap-12">
              <p className="text-body font-medium text-ink-muted">UX/UI designer · Graphic designer</p>
              <h1 id="hero-title" className="text-display">
                I start with the user’s problem and end with an interface that{" "}
                <span className="font-accent text-accent-word italic text-highlight">explains</span> itself.
              </h1>
              <p className="text-lead text-ink-muted">
                Eight years in visual communication, now designing digital products.
              </p>
              <div className="flex flex-wrap items-start gap-6">
                <Button href="/work" arrow>
                  View my work
                </Button>
                {/* Файлу CV ще немає. Коли з'явиться: прибрати disabled і додати href та download. */}
                <Button variant="secondary" arrow disabled disabledReason="CV is coming soon.">
                  Download CV
                </Button>
              </div>
            </div>
            <Image
              src={heroIllustration}
              alt=""
              preload
              sizes="(min-width: 768px) 33vw, 100vw"
              // 5/16 ширини контенту дають 300 px, як у макеті.
              className="aspect-portrait h-auto w-full rounded-media object-cover md:w-5/16"
            />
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
              {uxProjects.map((project) => (
                <WorkCard key={project.href} {...project} />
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
              {graphicProjects.map((project) => (
                <WorkCard key={project.href} {...project} coverSize="compact" />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
