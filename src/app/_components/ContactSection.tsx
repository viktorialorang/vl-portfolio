import Image from "next/image";
import photo from "@/assets/photo.png";
import { ContactForm } from "./ContactForm";
import { Sparkle } from "./Sparkle";

const linkStyles =
  "rounded-control text-lead font-medium text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Блок контакту. До 1024 px одна колонка: заголовок і вступ, форма, «Other ways to connect» (`contents` і `order-*`
 * міняють лише порядок). Від 1024 px дві: текст і «Other ways to connect» зліва, форма справа, вгорі вирівняні;
 * зірочка в куті, від lg між колонками. На сторінці контакту фото під текстом (`showPhoto`).
 * На головній `headingLevel` 2, на сторінці контакту 1.
 */
export function ContactSection({
  headingLevel = 2,
  showPhoto = false,
}: {
  headingLevel?: 1 | 2;
  showPhoto?: boolean;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className="relative mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
      <div className="contents lg:flex lg:w-5/12 lg:max-w-prose lg:flex-col lg:gap-8">
        {/* Відступ під міткою такий самий, як в About me: 24 px, від lg 32 px. */}
        <div className="order-1 flex max-w-prose flex-col gap-6 md:w-3/4 lg:order-none lg:w-auto lg:gap-8">
          <p className="text-body font-medium text-ink-muted">Get in touch</p>
          <div className="flex flex-col gap-6">
            <Heading
              id="contact-title"
              className="text-display-sm md:text-title-md lg:text-title xl:text-display"
            >
              Let’s create something <span className="text-highlight">meaningful</span>.
            </Heading>
            <p className="text-copy text-ink-muted md:text-lead">
              I’m open to UX/UI, product and web design opportunities in Karlstad and beyond. Whether you’re hiring or have
              a project in mind, I’d love to hear from you.
            </p>
          </div>
        </div>
        <div className="order-3 flex max-w-prose flex-col items-start gap-4 border-t border-line pt-4 md:w-3/4 lg:order-none lg:w-auto">
          <p className="text-caption text-ink-muted">Other ways to connect</p>
          <a href="mailto:viktoria.lorang@gmail.com" className={linkStyles}>
            Send me a message
          </a>
          <a href="https://www.linkedin.com/in/viktoria-lorang-49057417a" className={linkStyles}>
            Connect on LinkedIn <span aria-hidden="true">&nbsp;↗</span>
          </a>
        </div>
        {showPhoto && (
          <Image
            src={photo}
            alt=""
            sizes="(min-width: 1024px) 450px, 0px"
            className="order-4 hidden h-auto w-full lg:order-none lg:block"
          />
        )}
      </div>
      <div className="order-2 flex w-full max-w-prose flex-col gap-6 md:w-3/4 lg:order-none lg:w-auto lg:max-w-none lg:flex-1">
        <ContactForm />
      </div>
      <Sparkle className="absolute top-4 right-0 size-6 lg:top-8 lg:right-auto lg:left-5/12" />
    </div>
  );
}
