const container = "mx-auto w-full max-w-content";

/** Секція «Graphic design» на головній. Поки без вмісту, лише заголовок. */
export function GraphicDesign() {
  return (
    <section id="graphic-design" aria-labelledby="graphic-design-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      <div className={container}>
        <h2 id="graphic-design-title" className="text-title-sm text-highlight md:text-title-md lg:text-title xl:text-title-lg">
          Graphic design
        </h2>
      </div>
    </section>
  );
}
