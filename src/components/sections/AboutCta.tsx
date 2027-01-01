import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";
import { Button } from "@/components/Button";

/** Заклик до зв'язку: до 768 px заголовок, текст і кнопка одне під одним; від 768 px текст ліворуч, кнопка праворуч. Кнопка веде на /contact. */
export function AboutCta() {
  return (
    <section id="about-cta" aria-labelledby="about-cta-title" className="px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col items-start gap-6 pt-6 md:flex-row md:items-center md:justify-between lg:gap-16 lg:pt-8">
          <RevealLine />
          <div className="flex max-w-prose flex-col gap-3 md:max-w-none lg:gap-4">
            <h2 id="about-cta-title" data-reveal="title" className="text-title-xs md:text-title-sm lg:text-title">
              Let’s create something <span className="text-highlight">meaningful</span>.
            </h2>
            <p data-reveal="item" className="text-copy text-ink-muted lg:text-lead">
              I’m open to UX/UI, product and web design opportunities in Karlstad and beyond. Whether you’re hiring or have a project in mind, I’d love to hear from you.
            </p>
          </div>
          <div data-reveal="item" className="shrink-0">
            <Button href="/contact">Get in touch</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
