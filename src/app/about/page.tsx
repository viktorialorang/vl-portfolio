import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutNext } from "@/components/sections/AboutNext";
import { AboutStory } from "@/components/sections/AboutStory";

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
        <AboutStory />
        <AboutNext />
      </main>
    </>
  );
}
