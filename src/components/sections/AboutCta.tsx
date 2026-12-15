import { Button } from "@/components/Button";

/** Заклик до зв'язку: заголовок із текстом ліворуч, кнопка праворуч (від lg), нижче одна колонка. Кнопка веде на /contact. */
export function AboutCta() {
  return (
    <section aria-labelledby="about-cta-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col items-start gap-8 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16 xl:pt-12">
        <div className="flex max-w-prose flex-col gap-4 lg:max-w-none">
          <h2 id="about-cta-title" className="text-title-sm md:text-title-md lg:text-title">
            Now, tell me about <span className="text-highlight">you</span>.
          </h2>
          <p className="text-copy text-ink-muted md:text-lead">
            I’d love to hear about your team, your ideas or the problem you’re trying to solve.
          </p>
        </div>
        <Button href="/contact">Get in touch</Button>
      </div>
    </section>
  );
}
