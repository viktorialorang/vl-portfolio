import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";

/** «Exploring design with AI»: до 768 px одна колонка; від 768 px заголовок ліворуч, два абзаци праворуч. */
export function AboutAi() {
  return (
    <section id="about-ai" aria-labelledby="about-ai-title" className="px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col gap-6 pt-6 md:flex-row lg:gap-8 lg:pt-8">
          <RevealLine />
          <h2
            id="about-ai-title"
            data-reveal="title"
            className="text-title-xs md:w-1/3 md:text-title-xs-md lg:w-5/12 lg:text-title"
          >
            Exploring design <span className="block">with <span className="text-highlight">AI</span>.</span>
          </h2>
          <div className="flex max-w-prose flex-col gap-4 text-copy text-ink-muted md:max-w-none md:flex-1 lg:gap-6 lg:text-lead">
            <p data-reveal="item">
              I use AI tools to explore ideas, compare approaches and turn design concepts into working prototypes. AI
              supports my process, but user needs and my own design decisions guide the result.
            </p>
            <p data-reveal="item">
              For this portfolio, I’m exploring AI-assisted development to connect Figma designs with a live website.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
