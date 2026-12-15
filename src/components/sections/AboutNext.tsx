import { Button } from "@/components/Button";

/** Що я шукаю і наступний крок: кнопки Contact me та Download CV. До 1024 px одна колонка, від lg заголовок ліворуч, текст праворуч. */
export function AboutNext() {
  return (
    <section aria-labelledby="about-next-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:gap-16 xl:pt-12">
        <h2
          id="about-next-title"
          className="max-w-prose text-title-sm md:text-title-md lg:w-5/12 lg:max-w-none lg:text-title xl:text-title-lg"
        >
          What I’m <span className="text-highlight">looking for</span>.
        </h2>
        <div className="flex max-w-prose flex-col items-start gap-6 lg:max-w-none lg:flex-1 lg:gap-8">
          <p className="text-copy text-ink-muted md:text-lead">
            I’m looking for an on-site UX/UI role in Karlstad, full-time or on a project basis.
          </p>
          <div className="flex flex-wrap items-start gap-x-4 gap-y-4 md:gap-x-8">
            <Button href="/contact" arrow>
              Contact me
            </Button>
            {/* Файлу CV ще немає. Коли з'явиться: прибрати disabled і додати href та download. */}
            <Button variant="secondary" arrow disabled disabledReason="CV is coming soon.">
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
