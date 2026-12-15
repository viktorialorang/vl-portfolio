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

/** «A little about my journey»: заголовок ліворуч, три етапи праворуч (від lg), між етапами тонкі лінії. До 1024 px одна колонка. */
export function AboutJourney() {
  return (
    <section aria-labelledby="about-journey-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row xl:pt-12">
        <h2 id="about-journey-title" className="text-title-sm md:text-title-md lg:w-5/12 lg:text-title">
          A little about <span className="block text-highlight">my journey.</span>
        </h2>
        <ul className="flex max-w-prose flex-col gap-8 lg:max-w-none lg:flex-1">
          {steps.map((step) => (
            <li key={step.title} className="flex flex-col gap-2 border-t border-line pt-3 first:border-t-0 first:pt-0">
              <h3 className="text-heading">{step.title}</h3>
              <p className="text-copy text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
