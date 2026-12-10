import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { GraphicDesign } from "@/components/sections/GraphicDesign";
import { Hero } from "@/components/sections/Hero";
import { UxCases } from "@/components/sections/UxCases";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader activeHref="/" />

      {/* Відстань між секціями: тільки gap-section. Порядок за планом сайту. */}
      <main className="flex flex-col gap-section">
        <Hero />
        <UxCases />
        <GraphicDesign />
        <About />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
