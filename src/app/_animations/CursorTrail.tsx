"use client";

import { useRef } from "react";
import { sparklePath } from "../_components/Sparkle";
import { gsap, useGSAP } from "./gsap";

const STEP = 260; // скільки пікселів має пройти мишка до наступного елемента
const PAUSE = 300; // і щонайменше стільки мілісекунд між ними

// Дрібні речі з роботи дизайнера, у кольорах сайту. Зірочка з лого трапляється найчастіше.
const sparkle = <path d={sparklePath} transform="translate(16 16) scale(0.8)" className="fill-highlight" />;

const shapes = [
  sparkle,
  // Курсор
  <path key="cursor" d="M9 5l15 12-7 1 4 8-4 2-4-8-4 5z" className="fill-ink" />,
  // Кнопка
  <g key="button">
    <rect x="2" y="10" width="28" height="12" rx="6" className="fill-accent" />
    <rect x="9" y="15" width="14" height="2" rx="1" className="fill-surface" />
  </g>,
  sparkle,
  // Картка з вайрфрейму
  <g key="card">
    <rect x="4" y="4" width="24" height="24" rx="4" className="fill-surface stroke-ink-muted" />
    <rect x="8" y="8" width="16" height="9" rx="2" className="fill-accent-soft" />
    <path d="M8 21h16M8 24h10" className="stroke-ink-muted" />
  </g>,
  // Виділення фрейму з маркерами
  <g key="frame">
    <rect x="7" y="7" width="18" height="18" className="fill-none stroke-highlight" />
    {[
      [4, 4],
      [22, 4],
      [4, 22],
      [22, 22],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" className="fill-surface stroke-highlight" />
    ))}
  </g>,
  sparkle,
  // Зразки кольорів
  <g key="swatches">
    <circle cx="10" cy="16" r="7" className="fill-ink" />
    <circle cx="16" cy="16" r="7" className="fill-accent-soft" />
    <circle cx="22" cy="16" r="7" className="fill-highlight" />
  </g>,
];

/**
 * Шлейф за курсором: там, де пройшла мишка, зʼявляються дрібні елементи, падають і зникають.
 * Лише для мишки й без зменшення руху. Малюється під вмістом, тож не закриває тексту й не заважає натискати.
 * Над елементом з `data-trail-off` нові не зʼявляються.
 */
export function CursorTrail({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const area = root.current;
        if (!area) return;
        const items = gsap.utils.toArray<SVGElement>("[data-trail-item]", area);
        let next = 0;
        let last: { x: number; y: number; time: number } | null = null;

        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse" || (event.target as Element).closest("a, button, [data-trail-off]")) return;

          const box = area.getBoundingClientRect();
          const x = event.clientX - box.left;
          const y = event.clientY - box.top;
          const time = event.timeStamp;
          // Перший рух лише запамʼятовуємо: елемент зʼявляється, коли мишка справді пройшла відстань.
          if (!last) {
            last = { x, y, time };
            return;
          }
          if (time - last.time < PAUSE || Math.hypot(x - last.x, y - last.y) < STEP) return;
          last = { x, y, time };

          const item = items[next];
          next = (next + 1) % items.length;
          gsap.killTweensOf(item);
          gsap
            .timeline()
            .fromTo(
              item,
              { x, y, xPercent: -50, yPercent: -50, scale: 0, rotation: gsap.utils.random(-25, 25), opacity: 1 },
              { scale: 1, duration: 0.35, ease: "back.out(2)" },
            )
            .to(item, { y: y + 64, rotation: "+=20", opacity: 0, duration: 0.6, ease: "power2.in" }, 0.45);
        };

        area.addEventListener("pointermove", move);
        return () => area.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative isolate">
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {shapes.map((shape, index) => (
          <svg key={index} data-trail-item viewBox="0 0 32 32" className="absolute top-0 left-0 size-8 opacity-0">
            {shape}
          </svg>
        ))}
      </div>
    </div>
  );
}
