import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      {/* UX/UI work і Graphic design тимчасово прибрані: компоненти UxCases та GraphicDesign чекають вмісту. */}
      {/* Відстань між секціями: тільки gap-section. Порядок за планом сайту. */}
      <main className="mb-section flex flex-col gap-section">
        <Hero />
        <About />
        <Contact />
      </main>
    </>
  );
}
