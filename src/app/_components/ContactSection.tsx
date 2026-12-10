import Image from "next/image";
import photo from "@/assets/photo.png";
import { ContactForm } from "./ContactForm";

const contacts = [
  { label: "Email", href: "mailto:viktoria.lorang@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viktoria-lorang-49057417a" },
];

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
        {/* Відступ під міткою такий самий, як в About me: 24 px, від lg 32 px. */}
        <div className="flex flex-col gap-6 lg:gap-8">
          <p className="text-body font-medium text-ink-muted">Contact</p>
          <div className="flex flex-col gap-3">
            <Heading id="contact-title" className="text-title-sm md:text-title-md lg:text-title xl:text-title-lg">
              Are you hiring? Let’s <span className="text-highlight">talk</span>.
            </Heading>
            <p className="text-copy">
              I’m looking for a role as a UX/UI, product or web designer in Karlstad Municipality, on-site or hybrid.
              Remote also works. I can start 3 weeks after giving notice.
            </p>
          </div>
        </div>
        {showPhoto && (
          <Image src={photo} alt="" sizes="(min-width: 1024px) 450px, 0px" className="hidden h-auto w-full lg:block" />
        )}
      </div>
      <div className="flex w-full max-w-prose flex-col gap-6 md:w-3/4 lg:w-auto lg:max-w-none lg:flex-1">
        <ContactForm />
        <p className="text-body text-ink-muted">
          Other contacts:{" "}
          {contacts.map((contact, index) => (
            <span key={contact.label}>
              {index > 0 && " · "}
              <a
                href={contact.href}
                className="rounded-control text-ink underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {contact.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
