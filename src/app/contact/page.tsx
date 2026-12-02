import type { Metadata } from "next";
import { SiteHeader } from "../_components/SiteHeader";
import { contactEmail } from "../_data/contact";
import { ContactForm } from "../_components/ContactForm";

export const metadata: Metadata = {
  title: "Contact · Viktoria Lorang",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader activeHref="/contact" />

      <main className="px-4 py-12">
        <div className="mx-auto flex w-full max-w-content flex-col gap-8">
          <h1 className="text-section text-highlight">
            Want to get in touch?
            <br />
            Drop me a line
          </h1>
          <ContactForm email={contactEmail} />
        </div>
      </main>
    </>
  );
}
