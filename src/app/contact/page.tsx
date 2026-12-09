import type { Metadata } from "next";
import { SiteHeader } from "../_components/SiteHeader";
import { ContactSection } from "../_components/ContactSection";

export const metadata: Metadata = {
  title: "Contact · Viktoria Lorang",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader activeHref="/contact" />

      <main className="px-4 py-12">
        <ContactSection headingLevel={1} showPhoto />
      </main>
    </>
  );
}
