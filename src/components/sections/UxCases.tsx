const container = "mx-auto w-full max-w-content";

/** Секція «UX/UI work» на головній. Поки без вмісту, лише заголовок. */
export function UxCases() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-6 px-4">
      <div className={container}>
        <h2 id="work-title" className="text-display-sm text-highlight md:text-display">
          UX/UI work
        </h2>
      </div>
    </section>
  );
}
