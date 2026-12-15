import type { Metadata } from "next";
import { ContactSection } from "../_components/ContactSection";

export const metadata: Metadata = {
  title: "Contact · Viktoria Lorang",
};

export default function ContactPage() {
  return (
    <>
      <main className="px-6 py-12 md:px-12 lg:px-16">
        <ContactSection headingLevel={1} showPhoto />
      </main>
    </>
  );
}
