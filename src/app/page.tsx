import Image from "next/image";
import photo from "@/assets/photo.png";
import { ContactForm } from "./_components/ContactForm";
import { SiteHeader } from "./_components/SiteHeader";
import { contactEmail } from "./_data/contact";

// Бокові поля сторінки на вузькому екрані. Усередині контент не ширший за max-w-content.
const container = "mx-auto w-full max-w-content";

export default function Home() {
  return (
    <>
      <SiteHeader activeHref="/" />

      <main>
        <section aria-labelledby="hero-title" className="px-4 py-16">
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
          </div>
        </section>

        {/* Блоки з роботами (UX/UI і графічний дизайн) тимчасово прибрано. Попередній код є в історії Git. */}
        {/* Блок «Про мене»: пункт меню веде сюди. Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */}
        <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-4 py-16">
          {/* Текст зліва (10/16), фото справа (5/16). На телефоні фото зверху. */}
          <div className={`grid gap-8 md:grid-cols-16 md:gap-x-0 ${container}`}>
            <div className="flex flex-col items-start gap-6 md:col-span-10 md:col-start-1 md:row-start-1 md:pr-16">
              <h2 id="about-title" className="text-display-sm text-highlight md:text-display">
                About me
              </h2>
              <p className="max-w-prose text-lead text-ink-muted">
                Hi, I’m Viktoria, a UX/UI designer with a graphic design background, based in Karlstad, Sweden.
              </p>
              <div className="flex max-w-prose flex-col gap-4 text-body text-ink">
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
                  I still love graphic design, and I think it’s my edge: visual craft makes an interface not just usable,
                  but memorable.
                </p>
              </div>
            </div>
            <Image
              src={photo}
              alt="Viktoria Lorang"
              sizes="(min-width: 768px) 300px, 75vw"
              className="h-auto w-3/4 justify-self-center max-md:order-first md:col-span-5 md:col-start-12 md:row-start-1 md:w-full md:self-start"
            />
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6 px-4 pb-16">
          <div className={`flex flex-col gap-8 ${container}`}>
            <h2 id="contact-title" className="text-section text-highlight">
              Want to get in touch?
              <br />
              Drop me a line
            </h2>
            <ContactForm email={contactEmail} />
          </div>
        </section>
      </main>
    </>
  );
}
