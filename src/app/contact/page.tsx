import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { ContactSection } from "../_components/ContactSection";

export const metadata: Metadata = {
  title: "Contact · Viktoria Lorang",
};

export default function ContactPage() {
  return (
    <>
      <Header activeHref="/contact" />

      <main className="px-6 py-12 md:px-12 lg:px-16">
        <ContactSection headingLevel={1} showPhoto />
      </main>
    </>
  );
}
