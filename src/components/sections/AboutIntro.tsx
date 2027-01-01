import Image from "next/image";
import { Intro } from "@/app/_animations/Intro";
import { Reveal } from "@/app/_animations/Reveal";
import portrait from "@/assets/portrait.webp";

/**
 * Початок сторінки «Про мене».
 * 375 px (`contents` + `order-*` лише міняють порядок): мітка, заголовок, фото, два абзаци.
 * 768 px: фото ліворуч, праворуч колонка з міткою, заголовком і абзацами; мітка на одному рівні з верхом фото.
 * Від 1024 px текст по центру фото, а мітка стоїть над лівим верхнім кутом фото (макети 243:774, 243:687, 233:657).
 */
export function AboutIntro() {
  return (
    <Intro>
      {/* Reveal тут лише рухає фото за скролом; вихід робить Intro. */}
      <Reveal>
      <section id="about-intro" aria-labelledby="about-page-title" className="px-6 pt-8 md:px-12 md:pt-12 lg:px-16 lg:pt-16">
        <div className="relative mx-auto flex w-full max-w-content flex-col items-start gap-6 md:flex-row md:items-start lg:items-center lg:gap-16">
          <div data-intro="media" className="order-3 w-4/5 self-start md:order-none md:w-1/3 lg:w-5/12">
            <div className="overflow-hidden rounded-media">
              <div data-parallax="top">
                <Image
                  src={portrait}
                  alt="Viktoria Lorang"
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 768px) 33vw, 80vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
          <div className="contents md:flex md:flex-1 md:flex-col md:items-start md:gap-4 md:self-start lg:gap-6 lg:self-center">
            <p
              data-intro="label"
              className="order-1 text-body font-medium text-ink-muted md:order-none lg:absolute lg:top-0 lg:left-0 lg:z-10"
            >
              About me
            </p>
            <h1
              data-intro="title"
              id="about-page-title"
              className="order-2 text-title-sm md:order-none md:text-display-sm lg:text-title xl:text-title-lg"
            >
              I start with what people need, then design what they <span className="text-highlight">see</span>.
            </h1>
            <p data-intro="text" className="order-4 text-lead text-ink-muted md:order-none">
              Hi, I’m Viktoria, based in Karlstad, Sweden. I design websites and apps that help people find what they
              need and get things done.
            </p>
            <p data-intro="text" className="order-4 text-copy text-ink-muted md:order-none lg:text-lead">
              I enjoy finding out where people get stuck and why. I turn those insights into user flows, wireframes,
              prototypes and clear, consistent interfaces.
            </p>
          </div>
        </div>
      </section>
      </Reveal>
    </Intro>
  );
}
