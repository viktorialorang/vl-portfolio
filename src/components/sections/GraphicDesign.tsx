const container = "mx-auto w-full max-w-content";

/** Секція «Graphic design» на головній. Поки без вмісту, лише заголовок. */
export function GraphicDesign() {
  return (
    <section id="graphic-design" aria-labelledby="graphic-design-title" className="scroll-mt-6 px-4">
      <div className={container}>
        <h2 id="graphic-design-title" className="text-display-sm text-highlight md:text-display">
          Graphic design
        </h2>
      </div>
    </section>
  );
}
