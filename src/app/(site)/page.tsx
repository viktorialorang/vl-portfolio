import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { UxCases } from "@/components/sections/UxCases";

// Кейси читаємо з кешем: у dev він короткий, тож без цього рядка Next.js скаржиться на передрендер.
export const instant = false;

export default function Home() {
  return (
    <>
      {/* Graphic design тимчасово прибраний: компонент GraphicDesign чекає вмісту. */}
      {/* Відстань між секціями: тільки gap-section. Порядок за планом сайту. */}
      <main className="mb-section flex flex-col gap-section">
        <Hero />
        <UxCases />
        <About />
        <Contact />
      </main>
    </>
  );
}
