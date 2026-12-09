import { Button } from "@/components/Button";

const container = "mx-auto w-full max-w-content";

/** Перший екран: привітання, головний заголовок, підзаголовок. */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="scroll-mt-6 px-4 py-16">
      {/* Анімація WireToUi і кнопки View my work / Download CV тимчасово прибрані з головного екрана. Код компонента лишається в src/components/. */}
      <div className={`flex flex-col items-start gap-8 ${container}`}>
        <p className="text-display-sm font-bold text-ink md:text-display">Hi, I’m Viktoria.</p>
        <h1 id="hero-title" className="text-display-sm md:text-display">
          UX/UI designer for websites and apps that{" "}
          <span className="font-accent mr-1 text-accent-word-sm text-highlight md:text-accent-word">explain</span> themselves.
        </h1>
        <p className="text-lead text-ink-muted">
          I create clear, easy-to-use interfaces for <span className="font-semibold text-ink">teams and businesses</span>, turning a user’s problem into a design ready to build. Open to project work and full-time roles.
        </p>
        <Button href="#contact" arrow>
          Get in touch
        </Button>
      </div>
    </section>
  );
}
