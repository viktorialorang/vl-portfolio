import { ContactSection } from "@/app/_components/ContactSection";

/** Секція «Контакти» на головній: обгортка з якорем навколо блоку контакту. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      <ContactSection />
    </section>
  );
}
