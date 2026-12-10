import Image from "next/image";
import photo from "@/assets/photo.png";
import { ContactForm } from "./ContactForm";

/**
 * Блок контакту: заголовок і підзаголовок, форма. До 1024 px одна колонка, від 1024 px дві:
 * текст зліва, форма справа, вгорі вирівняні. На сторінці контакту фото під текстом (`showPhoto`).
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
    <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
      <div className="flex max-w-prose flex-col gap-8 md:w-3/4 lg:w-5/12">
        <div className="flex flex-col gap-3">
          <p className="text-body font-medium text-ink-muted">Contact</p>
          <Heading id="contact-title" className="text-title-sm md:text-title-md lg:text-title xl:text-title-lg">
            Get in <span className="text-highlight">touch</span>
          </Heading>
          <p className="text-copy">
            Hiring for a UX/UI role or have a design project in mind? I’d love to hear from you.
          </p>
        </div>
        {showPhoto && (
          <Image src={photo} alt="" sizes="(min-width: 1024px) 450px, 0px" className="hidden h-auto w-full lg:block" />
        )}
      </div>
      <div className="flex w-full max-w-prose md:w-3/4 lg:w-auto lg:max-w-none lg:flex-1">
        <ContactForm />
      </div>
    </div>
  );
}
