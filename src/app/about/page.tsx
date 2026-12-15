import type { Metadata } from "next";
import { AboutAi } from "@/components/sections/AboutAi";
import { AboutBeyond } from "@/components/sections/AboutBeyond";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutJourney } from "@/components/sections/AboutJourney";

export const metadata: Metadata = {
  title: "About · Viktoria Lorang",
};

export default function AboutPage() {
  return (
    <>
      {/* Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */}
      {/* Відстань між секціями: тільки gap-section. Шапка й футер у layout.tsx. */}
      <main className="flex flex-col gap-section">
        <AboutIntro />
        <AboutJourney />
        <AboutAi />
        <AboutBeyond />
        <AboutCta />
      </main>
    </>
  );
}
