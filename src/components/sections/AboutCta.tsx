import { Button } from "@/components/Button";

/** Заклик до зв'язку: до 768 px заголовок, текст і кнопка одне під одним; від 768 px текст ліворуч, кнопка праворуч. Кнопка веде на /contact. */
export function AboutCta() {
  return (
    <section id="about-cta" aria-labelledby="about-cta-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between lg:gap-16 lg:pt-8">
        <div className="flex max-w-prose flex-col gap-3 md:max-w-none lg:gap-4">
          <h2 id="about-cta-title" className="text-title-xs md:text-title-sm lg:text-title">
            Now, tell me about <span className="text-highlight">you</span>.
          </h2>
          <p className="text-copy text-ink-muted lg:text-lead">
            I’d love to hear about your team, your ideas or the problem you’re trying to solve.
          </p>
        </div>
        <div className="shrink-0">
          <Button href="/contact">Get in touch</Button>
        </div>
      </div>
    </section>
  );
}
