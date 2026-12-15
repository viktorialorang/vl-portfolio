import Image from "next/image";
import portrait from "@/assets/portrait.webp";

/**
 * Початок сторінки «Про мене»: мітка, H1, два абзаци й фото. До 1024 px одна колонка: мітка, фото, заголовок, абзаци.
 * Від lg фото ліворуч, текст праворуч, а мітка стоїть на одному рівні з верхом фото (як у макеті 233:657).
 */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-page-title" className="px-6 pt-12 md:px-12 md:pt-16 lg:px-16">
      <div className="relative mx-auto flex w-full max-w-content flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-16">
        <p className="text-body font-medium text-ink-muted lg:absolute lg:top-0 lg:left-0 lg:z-10">About me</p>
        <div className="w-4/5 self-center md:w-1/3 lg:w-5/12 lg:self-start">
          <Image
            src={portrait}
            alt="Viktoria Lorang"
            priority
            sizes="(min-width: 1024px) 440px, (min-width: 768px) 33vw, 80vw"
            className="h-auto w-full rounded-media"
          />
        </div>
        <div className="flex max-w-prose flex-col items-start gap-6 lg:max-w-none lg:flex-1 lg:self-center">
          <h1 id="about-page-title" className="text-title-sm md:text-title-md lg:text-title xl:text-title-lg">
            I start with what people need, then design what they <span className="text-highlight">see</span>.
          </h1>
          <div className="flex flex-col gap-4 text-copy text-ink-muted md:text-lead">
            <p>
              Hi, I’m Viktoria, based in Karlstad, Sweden. I design websites and apps that help people find what they
              need and get things done.
            </p>
            <p>
              I enjoy finding out where people get stuck and why. I turn those insights into user flows, wireframes,
              prototypes and clear, consistent interfaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
