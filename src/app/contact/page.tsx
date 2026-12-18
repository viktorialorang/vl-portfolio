import type { Metadata } from "next";
import { ContactPageSection } from "@/components/sections/ContactPageSection";

export const metadata: Metadata = {
  title: "Contact · Viktoria Lorang",
};

export default function ContactPage() {
  return (
    <>
      {/* Шапка й футер у layout.tsx. */}
      <main className="mb-section">
        <ContactPageSection />
      </main>
    </>
  );
}
