import Image from "next/image";
import photo from "@/assets/photo.png";

const container = "mx-auto w-full max-w-content";

/** Блок «Про мене»: пункт меню веде сюди. Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-4">
      {/* Текст зліва (10/16), фото справа (5/16). На телефоні фото зверху. */}
      <div className={`grid gap-8 md:grid-cols-16 md:gap-x-0 ${container}`}>
        <div className="flex flex-col items-start gap-6 md:col-span-10 md:col-start-1 md:row-start-1 md:pr-16">
          <h2 id="about-title" className="text-display-sm text-highlight md:text-display">
            About me
          </h2>
          <p className="max-w-prose text-lead text-ink-muted">
            Hi, I’m Viktoria, a UX/UI designer with a graphic design background, based in Karlstad, Sweden.
          </p>
          <div className="flex max-w-prose flex-col gap-4 text-body text-ink">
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
          </div>
        </div>
        <Image
          src={photo}
          alt="Viktoria Lorang"
          sizes="(min-width: 768px) 300px, 75vw"
          className="h-auto w-3/4 justify-self-center max-md:order-first md:col-span-5 md:col-start-12 md:row-start-1 md:w-full md:self-start"
        />
      </div>
    </section>
  );
}
