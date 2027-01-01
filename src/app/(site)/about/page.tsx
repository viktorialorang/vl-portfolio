import type { Metadata } from "next";
import { AboutAi } from "@/components/sections/AboutAi";
import { AboutBeyond } from "@/components/sections/AboutBeyond";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutJourney } from "@/components/sections/AboutJourney";
import { AboutTools } from "@/components/sections/AboutTools";

export const metadata: Metadata = {
  title: "About · Viktoria Lorang",
};

export default function AboutPage() {
  return (
    <>
      {/* Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */}
      {/* Відстань між секціями за макетами сторінки: 32 px на 375, 48 px від 768 (а не gap-section: у фреймах 36 і 48). Відступ до футера 32 px на 375 і 48 px від 768 (у фреймах 40 і 48), а не 96 px, як на інших сторінках. Шапка й футер у layout.tsx. */}
      <main className="mb-8 flex flex-col gap-8 md:mb-12 md:gap-12">
        <AboutIntro />
        <AboutJourney />
        <AboutAi />
        <AboutTools />
        <AboutBeyond />
        <AboutCta />
      </main>
    </>
  );
}
