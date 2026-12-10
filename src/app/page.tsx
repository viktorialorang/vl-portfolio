import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";

export default function Home() {
  return (
    <>
      <Header activeHref="/" />

      {/* UX/UI work і Graphic design тимчасово прибрані: компоненти UxCases та GraphicDesign чекають вмісту. */}
      {/* Відстань між секціями: тільки gap-section. Порядок за планом сайту. */}
      <main className="flex flex-col gap-section">
        <Hero />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
