"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";

const STAGGER = 0.12; // пауза між сусідніми елементами, що зʼявляються разом
const CARD_STAGGER = 0.25; // картки кейсів: більша пауза, щоб було видно, що вони виходять одна за одною

/**
 * Поява при скролі. Елементи всередині позначаються атрибутом `data-reveal`:
 * "title" (по словах), "item" (виїжджає знизу), "card" (так само, але з більшою паузою між картками), "list" (рядки по черзі), "line" (малюється зліва направо)
 * і "photo" (розкривається згори вниз). Текст кейсу (`.case-body`) позначати не треба.
 * `data-parallax` на обгортці фото трохи зсуває його за скролом (батьківський блок має `overflow-hidden`).
 * Кожен елемент зʼявляється один раз: показаний не ховається, навіть коли повертаєшся на сторінку.
 * `delay`: пауза перед першою появою, щоб пропустити вперед вихід першого екрана.
 */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Обидві настройки руху: за зменшення руху лишається тільки проявлення, без зсувів, масштабу й паралаксу.
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
        const reduce = Boolean(context.conditions?.reduce);
        const area = root.current;
        if (!area) return;

        // Блоки тексту кейсу приходять із Markdoc: вид появи визначаємо за тегом.
        area.querySelectorAll<HTMLElement>(".case-body article > *").forEach((el) => {
          el.dataset.reveal = el.matches("h2, h3, h4")
            ? "title"
            : el.matches("ul, ol")
              ? "list"
              : el.matches("hr")
                ? "line"
                : el.querySelector("img")
                  ? "photo"
                  : "item";
        });

        const pending = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", area)
          .filter((el) => !el.hasAttribute("data-reveal-done"));
        // Скрипт працює: запасну появу з CSS вимикаємо.
        pending.forEach((el) => el.setAttribute("data-reveal-ready", ""));

        context.add("play", (el: HTMLElement, wait: number) => {
          if (el.hasAttribute("data-reveal-run")) return;
          const done = () => el.setAttribute("data-reveal-done", "");
          const kind = el.dataset.reveal;

          if (kind === "title") {
            const split = SplitText.create(el, { type: "words" });
            gsap.fromTo(
              split.words,
              { opacity: 0, ...(!reduce && { y: 32 }) },
              {
                opacity: 1,
                ...(!reduce && { y: 0 }),
                duration: 0.55,
                delay: wait,
                stagger: { amount: 0.25 },
                ease: "power2.out",
                onComplete: () => {
                  split.revert();
                  done();
                },
              },
            );
          } else if (reduce && (kind === "line" || kind === "photo")) {
            // Замість малювання лінії й розкриття фото згори вниз — звичайне проявлення.
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: wait, clearProps: "opacity", onComplete: done });
          } else if (kind === "line") {
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.8, delay: wait, ease: "power2.inOut", clearProps: "transform", onComplete: done },
            );
          } else if (kind === "photo") {
            gsap.fromTo(
              el,
              { clipPath: "inset(0% 0% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                delay: wait,
                ease: "power2.inOut",
                clearProps: "clipPath",
                onComplete: done,
              },
            );
          } else {
            gsap.fromTo(
              kind === "list" ? Array.from(el.children) : el,
              { opacity: 0, ...(!reduce && { y: 40 }) },
              {
                opacity: 1,
                ...(!reduce && { y: 0 }),
                duration: 0.65,
                delay: wait,
                stagger: STAGGER,
                ease: "power2.out",
                clearProps: reduce ? "opacity" : "opacity,transform",
                onComplete: done,
              },
            );
          }
          // Початковий стан уже задано, тож CSS-приховування можна зняти.
          el.setAttribute("data-reveal-run", "");
        });

        let first = true;
        const enter = (batch: Element[]) => {
          let wait = first ? delay : 0;
          first = false;
          batch
            .filter((el) => !el.hasAttribute("data-reveal-run"))
            .forEach((el, index) => {
              context.play(el, wait);
              // Після шостого елемента паузу не нарощуємо, щоб не чекати задовго.
              if (index < 6) wait += (el as HTMLElement).dataset.reveal === "card" ? CARD_STAGGER : STAGGER;
            });
        };
        if (pending.length) {
          // `end: "max"` і `onLeave`: елемент, повз який прогорнули одним стрибком, теж зʼявляється.
          ScrollTrigger.batch(pending, {
            // Верх елемента дійшов до 90% висоти вікна. Число може бути відʼємним: тоді видиме одразу грає без прокрутки.
            // Не далі кінця сторінки, інакше нижні рядки футера ніколи б не дочекалися.
            start: (self) =>
              Math.min(
                (self.trigger?.getBoundingClientRect().top ?? 0) + window.scrollY - window.innerHeight * 0.9,
                ScrollTrigger.maxScroll(window) - 2,
              ),
            end: "max",
            interval: 0.1,
            onEnter: enter,
            onLeave: enter,
            onEnterBack: enter,
          });
        }

        const scrub = (el: Element) => ({
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        });
        // Паралакс — це рух за скролом: за зменшення руху його немає.
        gsap.utils.toArray<HTMLElement>(reduce ? [] : "[data-parallax]", area).forEach((el) => {
          // "top": портрет. Угорі майже немає поля, тож лише наближаємо від верхнього краю, щоб не зрізати голову.
          if (el.dataset.parallax === "top") {
            gsap.fromTo(
              el,
              { scale: 1, transformOrigin: "50% 0%" },
              { scale: 1.08, ease: "none", scrollTrigger: scrub(el) },
            );
            return;
          }
          // Обкладинка: трохи збільшена, тож під час зсуву країв не видно.
          gsap.fromTo(
            el,
            { scale: 1.06, yPercent: -2.5 },
            { scale: 1.06, yPercent: 2.5, ease: "none", scrollTrigger: scrub(el) },
          );
        });
        // Картинки в тексті кейсу не обрізаємо: лише зсуваємо.
        gsap.utils.toArray<HTMLElement>(reduce ? [] : ".case-body img", area).forEach((el) => {
          gsap.fromTo(el, { y: 16 }, { y: -16, ease: "none", scrollTrigger: scrub(el) });
        });

        // Висота сторінки змінюється (інша сторінка, картинки, шрифти): перераховуємо точки запуску.
        const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
        const observer = new ResizeObserver(() => refresh.restart(true));
        observer.observe(document.body);

        return () => {
          observer.disconnect();
          // Не догралий елемент зіграє наступного разу; показаний лишається видимим.
          pending
            .filter((el) => !el.hasAttribute("data-reveal-done"))
            .forEach((el) => {
              el.removeAttribute("data-reveal-run");
              el.removeAttribute("data-reveal-ready");
            });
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
