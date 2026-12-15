import { Sparkle } from "@/app/_components/Sparkle";

/**
 * «Away from the screen»: заголовок і список ліворуч, картка «Currently exploring» праворуч (від lg).
 * До 1024 px одна колонка, картка під списком.
 */
export function AboutBeyond() {
  return (
    <section aria-labelledby="about-beyond-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:gap-16 xl:pt-12">
        <div className="flex max-w-prose flex-col gap-6 lg:w-5/12 lg:max-w-none">
          <h2 id="about-beyond-title" className="text-title-sm md:text-title-md">
            Away from the <span className="text-highlight">screen</span>.
          </h2>
          <div className="flex flex-col gap-4 text-copy text-ink-muted md:text-lead">
            <p>A few things about me:</p>
            <ul className="flex list-disc flex-col gap-1 pl-6">
              <li>I enjoy discovering new places and planning trips.</li>
              <li>I’m always exploring new design tools.</li>
              <li>I speak Ukrainian, Swedish, Russian and English.</li>
            </ul>
          </div>
        </div>
        <div className="relative flex max-w-prose flex-col gap-6 rounded-card bg-accent-soft p-6 lg:max-w-none lg:flex-1 lg:p-8">
          <Sparkle className="absolute top-6 right-6 size-8 lg:top-8 lg:right-8" />
          <p className="text-caption text-ink-muted">Currently exploring</p>
          <h3 className="text-section md:text-title-sm">
            A small <span className="text-highlight">idea</span> from work
          </h3>
          <p className="text-copy text-ink-muted">
            I’m exploring a PDF editor that could help kitchen designers annotate and combine drawings more easily.
          </p>
        </div>
      </div>
    </section>
  );
}
