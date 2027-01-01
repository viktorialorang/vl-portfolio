import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";

const steps = [
  {
    title: "From IT to visual communication",
    text: "After studying IT, I spent over eight years in graphic design. I learned how to communicate through visuals, structure information and lead a design team.",
  },
  {
    title: "From visuals to real people",
    text: "At IKEA, designing kitchens taught me to listen, ask better questions and find solutions within real constraints — from budget to everyday routines.",
  },
  {
    title: "Bringing it all together in UX/UI",
    text: "My UX/UI education connected these experiences. I learned to research user needs, structure digital journeys and turn ideas into interactive prototypes.",
  },
];

/** «A little about my journey»: до 768 px одна колонка; від 768 px заголовок ліворуч, три етапи праворуч, між етапами тонкі лінії. */
export function AboutJourney() {
  return (
    <section id="about-journey" aria-labelledby="about-journey-title" className="px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col gap-6 pt-6 md:flex-row lg:gap-8 lg:pt-8">
          <RevealLine />
          <h2
            id="about-journey-title"
            data-reveal="title"
            className="text-title-xs md:w-1/3 md:text-title-xs-md lg:w-5/12 lg:text-title"
          >
            A little about <span className="block text-highlight">my journey.</span>
          </h2>
          <ul className="flex max-w-prose flex-col gap-4 md:max-w-none md:flex-1 lg:gap-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal="item"
                className="relative flex flex-col gap-2 pt-6 first:pt-0 lg:pt-3"
              >
                {index > 0 && <RevealLine />}
                <h3 className="text-lead font-semibold">{step.title}</h3>
                <p className="text-copy text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
