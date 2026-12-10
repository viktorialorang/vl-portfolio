const container = "mx-auto w-full max-w-content";

/** Секція «UX/UI work» на головній. Поки без вмісту, лише заголовок. */
export function UxCases() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      <div className={container}>
        <h2 id="work-title" className="text-title-sm text-highlight md:text-title-md lg:text-title xl:text-title-lg">
          UX/UI work
        </h2>
      </div>
    </section>
  );
}
