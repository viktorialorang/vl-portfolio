import { CursorTrail } from "@/app/_animations/CursorTrail";
import { Intro } from "@/app/_animations/Intro";
import { Button } from "@/components/Button";
import { ConnectingDots } from "@/components/ConnectingDots";

/** Перший екран: привітання, головний заголовок, підзаголовок, кнопки й інтерактивна сітка точок: під кнопками, від lg праворуч. */
export function Hero() {
  return (
    <CursorTrail>
      <Intro>
        <section id="hero" aria-labelledby="hero-title" className="scroll-mt-6 px-6 pt-12 md:px-12 md:pt-16 lg:px-16 xl:pt-section">
          <div className="mx-auto flex w-full max-w-content flex-col gap-6 md:gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="flex flex-col items-start gap-6 md:gap-8 lg:w-7/12">
              <div className="flex flex-col gap-4">
                <p data-intro="label" className="text-greeting-sm md:text-greeting-md lg:text-greeting xl:text-greeting-lg">
                  Hi, I’m Viktoria.
                </p>
                <h1 data-intro="title" id="hero-title" className="text-display-sm md:text-display-md lg:text-display">
                  I design digital experiences that work for <span className="text-highlight">people and businesses</span>.
                </h1>
                <p data-intro="text" className="text-subtitle-sm text-ink-muted md:text-lead lg:text-subtitle xl:text-subtitle-lg">
                  UX/UI designer based in Karlstad, Sweden, combining usability, visual design and business needs.
                </p>
              </div>
              <div data-intro="action" className="flex flex-wrap items-start gap-x-4 gap-y-4 md:gap-x-8">
                <Button href="/work">View my work</Button>
                <Button href="/contact" variant="text">
                  Get in touch
                </Button>
              </div>
            </div>
            {/* data-trail-off: над сіткою точок шлейфу немає, вона вже рухається за мишкою. */}
            <div data-trail-off data-intro="media" className="mx-auto w-4/5 md:w-1/2 lg:mx-0 lg:w-5/12">
              <ConnectingDots />
            </div>
          </div>
        </section>
      </Intro>
    </CursorTrail>
  );
}
