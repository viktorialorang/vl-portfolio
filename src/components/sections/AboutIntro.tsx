import Image from "next/image";
import portrait from "@/assets/portrait.webp";

/** Початок сторінки «Про мене»: мітка, H1, вступ і фото. До 1024 px фото під текстом, від lg праворуч. */
export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-page-title"
      className="px-6 pt-12 md:px-12 md:pt-16 lg:px-16 xl:pt-section"
    >
      <div className="mx-auto flex w-full max-w-content flex-col items-start gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="flex max-w-prose flex-col items-start gap-6 lg:w-7/12 lg:max-w-none lg:gap-8">
          <p className="text-body font-medium text-ink-muted">About me</p>
          <h1 id="about-page-title" className="text-title-sm md:text-title-md lg:text-title xl:text-title-lg">
            I start with what people need, then design what they <span className="text-highlight">see</span>.
          </h1>
          <p className="text-copy text-ink-muted md:text-lead">
            Hi, I’m Viktoria, a UX/UI designer with a graphic design background, based in Karlstad, Sweden.
          </p>
        </div>
        <div className="w-4/5 self-center md:w-1/3 lg:w-5/12 lg:self-auto">
          <Image
            src={portrait}
            alt="Viktoria Lorang"
            priority
            sizes="(min-width: 1024px) 440px, (min-width: 768px) 33vw, 80vw"
            className="h-auto w-full rounded-media"
          />
        </div>
      </div>
    </section>
  );
}
