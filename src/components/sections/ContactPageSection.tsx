import { Intro } from "@/app/_animations/Intro";
import { ContactSection } from "@/app/_components/ContactSection";

/**
 * Сторінка «Контакти»: той самий блок, що на головній (заголовок, вступ, «Other ways to connect», форма),
 * але з `h1` і з відступами окремої сторінки: 64 px від шапки до лінії, під лінією більше місця.
 * Відстань до футера задає сам футер (96 px), тут її не дублюємо.
 */
export function ContactPageSection() {
  return (
    <Intro>
      <section
        id="contact-page"
        aria-labelledby="contact-title"
        className="px-6 pt-12 md:px-12 md:pt-16 lg:px-16"
      >
        <ContactSection headingLevel={1} pageTop />
      </section>
    </Intro>
  );
}
