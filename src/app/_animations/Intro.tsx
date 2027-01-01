"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

// Сторінки, чий вступ уже показували. Живе до повного перезавантаження сайту.
const seen = new Set<string>();

/**
 * Вихід першого екрана. Елементи всередині позначаються атрибутом `data-intro`:
 * "label" (мітка), "title" (заголовок, цілим блоком), "text", "action" (кнопки, форма),
 * і "media" (фото, розкривається згори вниз). Усе нижче першого екрана позначається для `Reveal`.
 * До запуску їх ховає CSS у globals.css, тож екран не блимає. Увесь вихід триває до 1,5 с.
 * При поверненні на вже бачену сторінку елементи лише проявляються по черзі: без виїзду й розкриття фото.
 */
export function Intro({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Обидві настройки руху: за зменшення руху лишається тільки проявлення, без зсувів і розкриття.
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
        const path = window.location.pathname;
        // Тільки проявлення: за зменшення руху та при поверненні (виїзд після кожного кліку виглядав як смикання).
        const soft = Boolean(context.conditions?.reduce) || seen.has(path);
        const all = gsap.utils.toArray<HTMLElement>("[data-intro]", root.current);
        const show = () => all.forEach((el) => el.setAttribute("data-intro-run", ""));
        const hide = () => all.forEach((el) => el.removeAttribute("data-intro-run"));

        // Елементи вже видно (запізнілий скрипт або старий браузер): не ховаємо їх удруге.
        // Коли зі сторінки підуть, сховаємо, щоб при поверненні вступ зіграв.
        if (all.some((el) => getComputedStyle(el).opacity !== "0")) {
          show();
          return hide;
        }

        const pick = (kind: string) => all.filter((el) => el.dataset.intro === kind);
        const timeline = gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });

        // Початок кожної групи фіксований, `amount` ділиться між елементами: загальний час не залежить від їх кількості.
        const rise = (targets: Element[], at: number, amount = 0) => {
          if (!targets.length) return;
          timeline.fromTo(
            targets,
            { opacity: 0, ...(!soft && { y: 32 }) },
            { opacity: 1, ...(!soft && { y: 0 }), stagger: { amount }, clearProps: soft ? "opacity" : "opacity,transform" },
            at,
          );
        };

        rise(pick("label"), 0);
        // Заголовок не ділимо на слова: у Safari під час такої анімації шрифт виглядав більшим, ніж після неї.
        rise(pick("title"), 0.1);
        rise(pick("text"), 0.55, 0.1);
        rise(pick("action"), 0.75, 0.15);

        const media = pick("media");
        if (soft) {
          rise(media, 0.7);
        } else if (media.length) {
          timeline.fromTo(
            media,
            { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut", clearProps: "opacity,clipPath" },
            0.7,
          );
        }

        // Сторінку вважаємо баченою, коли вступ уже помітно почався.
        timeline.call(() => void seen.add(path), [], 0.3);

        // Початковий стан уже задано, тож CSS-приховування можна зняти.
        show();
        // Відхід зі сторінки: ховаємо, щоб при кожному поверненні вступ зіграв знову.
        // Видимими елементи зробить повторний запуск, а якщо його не буде — запасна поява з CSS.
        return hide;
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
