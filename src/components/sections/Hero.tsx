import { Button } from "@/components/Button";

/** Перший екран: привітання, головний заголовок, підзаголовок, кнопки. */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="scroll-mt-6 px-6 pt-12 md:px-12 md:pt-16 lg:px-16 xl:pt-section">
      <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6 md:gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-greeting-sm md:text-greeting-md lg:text-greeting xl:text-greeting-lg">Hi, I’m Viktoria.</p>
          <h1 id="hero-title" className="text-display-sm md:text-display-md lg:text-display xl:text-display-lg">
            I design websites and apps <br className="hidden md:block" />
            with a <span className="text-highlight">clear</span> <span className="whitespace-nowrap">next step</span>.
          </h1>
          <p className="text-subtitle-sm text-ink-muted md:text-lead lg:text-subtitle xl:text-subtitle-lg">
            UX/UI designer based in Karlstad, Sweden.
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row md:flex-wrap md:gap-6">
          {/* «View my work» повернемо разом із секціями робіт, а ця кнопка знову стане текстовою. */}
          <Button href="#contact" fullWidthMobile>
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
