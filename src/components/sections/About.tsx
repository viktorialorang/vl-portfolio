import Image from "next/image";
import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";
import { Button } from "@/components/Button";
import portrait from "@/assets/portrait.webp";

/**
 * Блок «Про мене»: пункт меню веде сюди. До 1024 px одна колонка: мітка, портрет, заголовок, абзаци, кнопка
 * (`contents` і `order-*` міняють лише порядок). Від lg портрет ліворуч, текст праворуч, мітка «About me» на одному рівні з верхом фото. Кнопка веде на /about.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col items-start gap-4 pt-8 lg:flex-row lg:items-start lg:gap-16 xl:pt-12">
          <RevealLine />
          <div className="order-2 mb-2 w-4/5 self-center md:w-1/3 lg:order-none lg:mb-0 lg:w-5/12 lg:self-auto">
            <div data-reveal="photo" className="overflow-hidden rounded-media">
              <div data-parallax="top">
                <Image
                  src={portrait}
                  alt="Viktoria Lorang"
                  sizes="(min-width: 1024px) 440px, (min-width: 768px) 33vw, 80vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
          <div className="contents lg:flex lg:flex-1 lg:flex-col lg:items-start lg:gap-6">
            <p data-reveal="item" className="order-1 text-body font-medium text-ink-muted lg:order-none lg:mb-2">
              About me
            </p>
            <h2
              id="about-title"
              data-reveal="title"
              className="order-3 text-title-sm md:text-title-md lg:order-none lg:text-title xl:text-title-lg"
            >
              I start with what people need, then design what they <span className="text-highlight">see</span>.
            </h2>
            <p data-reveal="item" className="order-3 max-w-prose text-copy text-ink-muted md:text-lead lg:order-none lg:max-w-none">
              I’m a UX/UI designer based in Karlstad, Sweden, with over eight years of experience in graphic design and a
              background in IT.
            </p>
            <p data-reveal="item" className="order-3 max-w-prose text-copy text-ink-muted md:text-lead lg:order-none lg:max-w-none">
              My approach combines user-centered thinking, visual communication and an understanding of real business
              needs.
            </p>
            <div data-reveal="item" className="order-3 lg:order-none">
              <Button href="/about">More about me</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
