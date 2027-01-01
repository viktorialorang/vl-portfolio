import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";
import { Sparkle } from "@/app/_components/Sparkle";

/**
 * «Away from the screen»: заголовок і список, поруч картка «Currently exploring».
 * До 768 px одна колонка, картка під списком; від 768 px колонки поруч.
 */
export function AboutBeyond() {
  return (
    <section id="about-beyond" aria-labelledby="about-beyond-title" className="px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col gap-6 pt-6 md:flex-row lg:gap-16 lg:pt-8">
          <RevealLine />
          <div className="flex max-w-prose flex-col gap-4 md:w-5/12 md:max-w-none lg:gap-6">
            <h2 id="about-beyond-title" data-reveal="title" className="text-title-xs md:text-title-xs-md lg:text-title-md">
              Away from the <span className="text-highlight">screen</span>.
            </h2>
            <div className="flex flex-col gap-6 text-copy text-ink-muted lg:text-lead">
              <p data-reveal="item">A few things about me:</p>
              <ul data-reveal="list" className="list-inside list-disc">
                <li>I enjoy discovering new places and planning trips.</li>
                <li>I’m always exploring new design tools.</li>
                <li>I speak Ukrainian, Swedish, Russian and English.</li>
              </ul>
            </div>
          </div>
          <div
            data-reveal="item"
            className="relative flex max-w-prose flex-col gap-3 rounded-card bg-accent-soft p-6 md:max-w-none md:flex-1 lg:gap-6 lg:p-8"
          >
            <Sparkle className="absolute top-4 right-6 size-6 lg:top-8 lg:right-8 lg:size-8" />
            <p className="text-caption text-ink-muted">Currently exploring</p>
            <h3 className="text-section lg:text-title-sm">
              A small <span className="text-highlight">idea</span> from work
            </h3>
            <p className="text-copy text-ink-muted">
              I’m exploring a PDF editor that could help kitchen designers annotate and combine drawings more easily.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
