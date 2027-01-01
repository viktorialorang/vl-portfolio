"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "./gsap";

/**
 * Вихід першого екрана. Елементи всередині позначаються атрибутом `data-intro`:
 * "label" (мітка), "title" (заголовок, по словах), "text", "action" (кнопки, форма),
 * і "media" (фото, розкривається згори вниз). Усе нижче першого екрана позначається для `Reveal`.
 * До запуску їх ховає CSS у globals.css, тож екран не блимає. Увесь вихід триває до 1,5 с.
 */
export function Intro({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Обидві настройки руху: за зменшення руху лишається тільки проявлення, без зсувів і розкриття.
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
        const reduce = Boolean(context.conditions?.reduce);
        const all = gsap.utils.toArray<HTMLElement>("[data-intro]", root.current);
        const show = () => all.forEach((el) => el.setAttribute("data-intro-run", ""));
        const hide = () => all.forEach((el) => el.removeAttribute("data-intro-run"));

        // Елементи вже видно (повернення на сторінку, запізнілий скрипт або старий браузер): не ховаємо їх удруге.
        if (all.some((el) => getComputedStyle(el).opacity !== "0")) {
          show();
          return;
        }
        let done = false;

        const pick = (kind: string) => all.filter((el) => el.dataset.intro === kind);
        const splits = pick("title").map((el) => SplitText.create(el, { type: "words" }));
        const timeline = gsap.timeline({
          defaults: { duration: 0.5, ease: "power2.out" },
          // Після виходу повертаємо заголовку звичайну розмітку.
          onComplete: () => {
            done = true;
            splits.forEach((split) => split.revert());
          },
        });

        // Початок кожної групи фіксований, `amount` ділиться між елементами: загальний час не залежить від їх кількості.
        const rise = (targets: Element[], at: number, amount = 0) => {
          if (!targets.length) return;
          timeline.fromTo(
            targets,
            { opacity: 0, ...(!reduce && { y: 32 }) },
            { opacity: 1, ...(!reduce && { y: 0 }), stagger: { amount }, clearProps: reduce ? "opacity" : "opacity,transform" },
            at,
          );
        };

        rise(pick("label"), 0);
        const words = splits.flatMap((split) => split.words);
        if (words.length) {
          // Safari: кожне слово тримаємо на власному шарі до кінця всього виходу, а не повертаємо по одному.
          // Інакше літери «клацають» слово за словом. Стилі прибирає `split.revert()` разом із самими словами.
          if (!reduce) gsap.set(words, { willChange: "transform, opacity" });
          timeline.fromTo(
            words,
            { opacity: 0, ...(!reduce && { y: 32 }) },
            { opacity: 1, ...(!reduce && { y: 0, force3D: true }), stagger: { amount: 0.35 } },
            0.1,
          );
        }
        rise(pick("text"), 0.55, 0.1);
        rise(pick("action"), 0.75, 0.15);

        const media = pick("media");
        if (reduce) {
          rise(media, 0.7);
        } else if (media.length) {
          timeline.fromTo(
            media,
            { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut", clearProps: "opacity,clipPath" },
            0.7,
          );
        }

        // Початковий стан уже задано, тож CSS-приховування можна зняти.
        show();
        // Перерваний вихід зіграє знову; догралий лишається видимим.
        return () => {
          if (!done) hide();
        };
      });
    },
    { scope: root },
  );

  // `contents`: обгортка не впливає на розкладку.
  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
