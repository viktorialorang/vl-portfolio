import Image from "next/image";
import { sparklePath } from "@/app/_components/Sparkle";
import { Button } from "@/components/Button";
import portrait from "@/assets/portrait.png";

// Завиток під заголовком: вбудований SVG, зірочка з лого спалахує, а лінія малюється від неї.
const flourishes = [
  {
    width: 162,
    height: 22,
    strokeWidth: 0.833,
    className: "md:hidden",
    star: "translate(9.67 8.67) scale(0.54)",
    line: "M23.6667 13.3333C42.3333 22.6667 67.6667 20.6667 91 13.3333C114.333 6 131.667 4 159.667 17.3333",
  },
  {
    width: 240,
    height: 33,
    strokeWidth: 1.25,
    className: "hidden md:block",
    star: "translate(13 13) scale(0.81)",
    line: "M34 20C62 34 100 31 135 20C170 9 196 6 238 26",
  },
];

function Flourish() {
  return flourishes.map((item) => (
    <svg
      key={item.width}
      aria-hidden="true"
      width={item.width}
      height={item.height}
      viewBox={`0 0 ${item.width} ${item.height}`}
      fill="none"
      className={`overflow-visible ${item.className}`}
    >
      <g transform={item.star}>
        <path d={sparklePath} className="site-logo-sparkle fill-highlight" />
      </g>
      <path
        d={item.line}
        pathLength={1}
        strokeWidth={item.strokeWidth}
        strokeLinecap="round"
        className="flourish-line stroke-highlight"
      />
    </svg>
  ));
}

// Кнопки стоять у двох місцях, видно завжди одне: до lg після біографії, від lg під завитком.
function Actions({ className }: { className: string }) {
  return (
    <div className={`flex-wrap items-start gap-4 ${className}`}>
      <Button href="#contact">Contact me</Button>
      {/* CV поки не публікуємо. Коли PDF буде виправлений: прибрати disabled і додати href та download. */}
      <Button variant="secondary" disabled disabledReason="CV is coming soon.">
        Download CV
      </Button>
    </div>
  );
}

/** Блок «Про мене»: пункт меню веде сюди. Блок «Як я працюю» (4–5 кроків) додамо після відповіді на питання 16 у плані. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      {/* До lg одна колонка, від lg три: заголовок, портрет, біографія. */}
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-start lg:gap-12 xl:pt-12">
        <div className="flex flex-col items-start gap-4 lg:w-5/16 lg:gap-6">
          <p className="mb-2 text-body font-medium text-ink-muted">About me</p>
          <h2 id="about-title" className="text-title-sm md:text-title-md">
            I start with what people need, then design what they <span className="text-highlight">see</span>.
          </h2>
          <Flourish />
          <Actions className="hidden lg:flex" />
        </div>
        <div className="w-1/2 md:w-1/4 lg:w-3/16">
          <Image
            src={portrait}
            alt="Viktoria Lorang"
            sizes="(min-width: 1024px) 190px, (min-width: 768px) 25vw, 50vw"
            className="mx-auto h-auto w-7/8 rounded-media"
          />
        </div>
        <div className="flex max-w-prose flex-col gap-4 text-copy lg:flex-1 lg:gap-6">
          <p>
            I design websites and apps, and redesign existing ones. Before deciding how a screen should look, I want
            to know what someone came there to do. I study the audience and competitors, then move through user flows and
            wireframes to interactive prototypes in Figma.
          </p>
          <p>
            Behind that are over eight years in graphic design, from packaging and brand identities to vehicle graphics.
            At PentoPak I also led the design department. At NIKO I made marketing materials for digital and print, and
            at IKEA graphic materials in line with the brand.
          </p>
          <p>
            Designing kitchens at IKEA taught me to turn a customer’s wishes into a layout that suits their space and
            budget.
          </p>
          <p>I use AI to draft and refine website copy, and I make the final decisions myself.</p>
          <Actions className="flex lg:hidden" />
        </div>
      </div>
    </section>
  );
}
