/** Шлях від графічного дизайну до UX/UI і підхід до роботи. До 1024 px одна колонка, від lg заголовок ліворуч, текст праворуч. */
export function AboutStory() {
  return (
    <section aria-labelledby="about-story-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:gap-16 xl:pt-12">
        <h2
          id="about-story-title"
          className="max-w-prose text-title-sm md:text-title-md lg:w-5/12 lg:max-w-none lg:text-title xl:text-title-lg"
        >
          From graphic design to <span className="text-highlight">UX/UI</span>.
        </h2>
        <div className="flex max-w-prose flex-col gap-4 text-copy text-ink-muted md:text-lead lg:max-w-none lg:flex-1 lg:gap-6">
          <p>
            I’m passionate about designing interfaces that make sense. I start by understanding the problem, then make
            sure every decision on the screen has a reason I can explain.
          </p>
          <p>
            I’ve spent 8+ years in graphic design, from packaging labels and brand identities to vehicle branding and
            outdoor advertising. That’s where my eye for layout, typography and color comes from. Then I took the step
            into UX/UI and completed a UX/UI designer course, where I designed websites and apps in Figma, from
            competitor research and user flows to wireframes and prototypes.
          </p>
          <p>
            Along the way I also tried my hand as a kitchen designer. Planning kitchens taught me to listen to what
            people actually need, to work within real-world constraints like space and practical requirements, and to
            turn a client’s wishes into a layout that works every day. It’s the same way of thinking I bring to
            interfaces.
          </p>
          <p>
            I still love graphic design, and I think it’s my edge: visual craft makes an interface not just usable, but
            memorable.
          </p>
        </div>
      </div>
    </section>
  );
}
