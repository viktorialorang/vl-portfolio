import type { Metadata } from "next";
import Image from "next/image";
import photo from "@/assets/photo.png";
import { Button } from "@/components/Button";
import { SiteHeader } from "../_components/SiteHeader";

export const metadata: Metadata = {
  title: "About · Viktoria Lorang",
};

const container = "mx-auto w-full max-w-content";

export default function AboutPage() {
  return (
    <>
      <SiteHeader activeHref="/about" />

      <main className="px-4 py-12">
        <div className={`flex flex-col gap-12 md:gap-16 ${container}`}>
          <section className="grid gap-8 md:grid-cols-16 md:gap-x-0">
            <div className="flex flex-col items-start gap-6 md:col-span-10 md:self-center md:pr-16">
              <h1 className="text-section text-highlight">About me</h1>
              <p className="text-lead text-ink-muted">
                Hi, I’m Viktoria, a UX/UI designer with a graphic design background, based in Karlstad, Sweden.
              </p>
            </div>
            <Image
              src={photo}
              alt="Viktoria Lorang"
              priority
              sizes="(min-width: 768px) 300px, 75vw"
              className="h-auto w-3/4 justify-self-center md:col-span-5 md:col-start-12 md:w-full"
            />
          </section>

          {/* Тут буде блок «Як я працюю» (4–5 кроків): додамо після відповіді на питання 16 у плані. */}

          <section aria-label="About me" className="flex max-w-prose flex-col gap-4 text-body text-ink">
            <p>
              I’m passionate about designing interfaces that make sense. I start by understanding the problem, then make
              sure every decision on the screen has a reason I can explain.
            </p>
            <p>
              I’ve spent 8+ years in graphic design, from packaging labels and brand identities to vehicle branding and
              outdoor advertising. That’s where my eye for layout, typography and color comes from. Then I took the step
              into UX/UI and completed a UX/UI designer course, where I designed websites and apps in Figma, from
              competitor research and user flows to wireframes and prototypes.
            </p>
            <p>
              Along the way I also tried my hand as a kitchen designer. Planning kitchens taught me to listen to what
              people actually need, to work within real-world constraints like space and practical requirements, and to
              turn a client’s wishes into a layout that works every day. It’s the same way of thinking I bring to
              interfaces.
            </p>
            <p>
              I still love graphic design, and I think it’s my edge: visual craft makes an interface not just usable,
              but memorable.
            </p>
          </section>

          <div className="flex flex-wrap items-start gap-6">
            <Button href="/contact" arrow>
              Contact me
            </Button>
            {/* Файлу CV ще немає. Коли з'явиться: прибрати disabled і додати href та download. */}
            <Button variant="secondary" arrow disabled disabledReason="CV is coming soon.">
              Download CV
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
