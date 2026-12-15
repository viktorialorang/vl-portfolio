/** «Exploring design with AI»: заголовок ліворуч, два абзаци праворуч (від lg). До 1024 px одна колонка. */
export function AboutAi() {
  return (
    <section aria-labelledby="about-ai-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row xl:pt-12">
        <h2 id="about-ai-title" className="text-title-sm md:text-title-md lg:w-5/12 lg:text-title">
          Exploring design <span className="block">with <span className="text-highlight">AI</span>.</span>
        </h2>
        <div className="flex max-w-prose flex-col gap-4 text-copy text-ink-muted md:text-lead lg:max-w-none lg:flex-1 lg:gap-6">
          <p>
            I use AI tools to explore ideas, compare approaches and turn design concepts into working prototypes. AI
            supports my process, but user needs and my own design decisions guide the result.
          </p>
          <p>For this portfolio, I’m exploring AI-assisted development to connect Figma designs with a live website.</p>
        </div>
      </div>
    </section>
  );
}
