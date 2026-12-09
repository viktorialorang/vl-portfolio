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
    <div className="mx-auto grid w-full max-w-content items-start gap-8 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Heading id="contact-title" className="text-display-sm text-highlight md:text-display">
            Get in touch
          </Heading>
          <p className="max-w-prose text-lead text-ink-muted">
            Hiring for a UX/UI role or have a design project in mind? I’d love to hear from you.
          </p>
        </div>
        {showPhoto && (
          <Image src={photo} alt="" sizes="(min-width: 1024px) 450px, 0px" className="hidden h-auto w-full lg:block" />
        )}
      </div>
      <ContactForm />
    </div>
  );
}
