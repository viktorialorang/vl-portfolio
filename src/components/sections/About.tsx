import Image from "next/image";
import flourishSmall from "@/assets/flourish-sm.svg";
import flourish from "@/assets/flourish.svg";
import portrait from "@/assets/portrait.png";

/** Блок «Про мене»: пункт меню веде сюди. Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      {/* До lg одна колонка, від lg три: заголовок, портрет, біографія. */}
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-start lg:gap-12 xl:pt-12">
        <div className="flex flex-col items-start gap-4 lg:w-5/16 lg:gap-6">
          <p className="text-body font-medium text-ink-muted">About me</p>
          <h2 id="about-title" className="text-title-sm md:text-title-md">
            I start with what people need, then design what they <span className="text-highlight">see</span>.
          </h2>
          <Image src={flourishSmall} alt="" className="md:hidden" />
          <Image src={flourish} alt="" className="hidden md:block" />
        </div>
        <div className="w-1/2 md:w-1/4 lg:w-3/16">
          <Image
            src={portrait}
            alt="Viktoria Lorang"
            sizes="(min-width: 1024px) 190px, (min-width: 768px) 25vw, 50vw"
            className="mx-auto h-auto w-7/8 rounded-media"
          />
        </div>
        <div className="flex max-w-prose flex-col gap-4 text-copy lg:flex-1 lg:gap-6">
          <p>
            I’ve worked in graphic design for over eight years, from packaging and brand identities to vehicle graphics.
            That’s where I developed my eye for layout, typography and colour.
          </p>
          <p>
            Designing kitchens at IKEA taught me how to turn what a customer wants into a layout that fits their space,
            their budget and the way they live.
          </p>
          <p>
            I bring both experiences to UX/UI. During my UX/UI course, I designed websites and apps in Figma, from
            competitor research and user flows to wireframes and interactive prototypes. Before I decide how a screen
            should look, I want to know what someone came there to do.
          </p>
        </div>
      </div>
    </section>
  );
}
