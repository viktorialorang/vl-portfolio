"use client";

import { useEffect, useRef } from "react";
import { sparklePath } from "@/app/_components/Sparkle";

/** Сітка 13 × 13 точок, як у макеті. */
const count = 13;
/** Де «центр тяжіння» стоїть у спокої, у частках розміру малюнка (збігається з макетом). */
const restCenter = { x: 0.567, y: 0.468 };
/** Висота до ширини в макеті: 470 до 476. */
const ratio = 470 / 476;
/** Радіус дії центра в клітинках сітки. */
const reach = 3.4;
/** Радіус контуру зірочки з `Sparkle` (див. `sparklePath`). */
const starRadius = 16;
/** Розмір зірочки в центрі: множник 1 дає радіус 16 px. */
const starScale = 1;
/** Нахил зірочки, як у макеті (−12°). */
const starTilt = -Math.PI / 15;
/** Інерція центра, мс: що більше, то повільніше й мʼякше він іде за мишкою. */
const smoothing = 140;

/** Плавний перехід від 0 до 1, поки `value` росте від `from` до `to`. */
function fade(from: number, to: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

export type ConnectingDotsProps = {
  /** Лише розташування й розмір у макеті. */
  className?: string;
};

type Point = { x: number; y: number };

/**
 * Декоративна сітка точок: у спокої біля центра точки зсуваються до нього, збільшуються, стають кольору `highlight`
 * (зірочками, меншими й прозорішими за центральну) й сполучаються з ним лініями; сам центр позначає фірмова зірочка. Коли мишка поруч, центр іде за нею. Не кнопка, для екранних читачів прихована.
 */
export function ConnectingDots({ className = "" }: ConnectingDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    // Кольори беремо з токенів, щоб малюнок змінювався разом із ними.
    const styles = getComputedStyle(canvas);
    const restColor = styles.getPropertyValue("--color-ink-muted").trim();
    const activeColor = styles.getPropertyValue("--color-highlight").trim();
    const star = new Path2D(sparklePath);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let frame = 0;
    let center: Point = { x: 0, y: 0 };
    let target: Point = { x: 0, y: 0 };
    // Проміжна точка між мишкою й центром: з нею рух плавно і починається, і гальмує.
    let lead: Point = { x: 0, y: 0 };
    let previousTime = 0;
    // Без мишки (телефон, планшет) центр сам повільно кружляє, поки сітку видно й пальця на ній немає.
    const noHover = window.matchMedia("(hover: none)");
    let visible = false;
    let touched = false;

    const drifting = () => noHover.matches && visible && !touched && !reducedMotion.matches;

    function draw() {
      if (!context) return;
      const cell = width / count;
      const radius = cell * reach;
      context.clearRect(0, 0, width, height);

      const dots: { x: number; y: number; weight: number }[] = [];
      for (let column = 0; column < count; column += 1) {
        for (let row = 0; row < count; row += 1) {
          const baseX = (column + 0.5) * cell;
          const baseY = (row + 0.5) * cell * ratio;
          const distance = Math.hypot(center.x - baseX, center.y - baseY);
          const weight = Math.max(0, 1 - distance / radius);
          const pull = weight * weight * 0.3;
          dots.push({ x: baseX + (center.x - baseX) * pull, y: baseY + (center.y - baseY) * pull, weight });
        }
      }

      context.lineWidth = 1;
      context.strokeStyle = activeColor;
      for (const dot of dots) {
        const alpha = Math.min(1, dot.weight * 1.2) * fade(0.08, 0.35, dot.weight);
        if (alpha === 0) continue;
        context.globalAlpha = alpha;
        context.beginPath();
        context.moveTo(center.x, center.y);
        context.lineTo(dot.x, dot.y);
        context.stroke();
      }

      for (const dot of dots) {
        // Крапка поступово переходить у зірочку: одна гасне, друга проступає.
        const mix = fade(0.04, 0.24, dot.weight);
        if (mix < 1) {
          context.globalAlpha = 0.35 * (1 - mix);
          context.fillStyle = restColor;
          context.beginPath();
          context.arc(dot.x, dot.y, 2.1 + dot.weight * 3.9, 0, Math.PI * 2);
          context.fill();
        }
        if (mix > 0) {
          // Активні точки: менші зірочки, світліші й прозоріші за центральну.
          const size = (3.5 + dot.weight * 5.5) / starRadius;
          context.globalAlpha = (0.45 + dot.weight * 0.3) * mix;
          context.fillStyle = activeColor;
          context.save();
          context.translate(dot.x, dot.y);
          context.rotate(starTilt);
          context.scale(size, size);
          context.fill(star);
          context.restore();
        }
      }

      // Центр: фірмова зірочка замість крапки.
      context.globalAlpha = 1;
      context.fillStyle = activeColor;
      context.save();
      context.translate(center.x, center.y);
      context.rotate(starTilt);
      context.scale(starScale, starScale);
      context.fill(star);
      context.restore();
    }

    // Центр ідучи до цілі; кадри крутимо, лише поки він рухається.
    function step(time: number) {
      frame = 0;
      // Крок залежить від часу, а не від кількості кадрів: на 60 і 120 Гц рух однаковий.
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
      const share = 1 - Math.exp(-elapsed / smoothing);
      const drift = drifting();
      // Два різні періоди: шлях не повторюється по тому самому колу.
      if (drift) {
        target = {
          x: (restCenter.x + 0.2 * Math.sin(time / 2300)) * width,
          y: (restCenter.y + 0.16 * Math.sin(time / 3100)) * height,
        };
      }
      lead = { x: lead.x + (target.x - lead.x) * share, y: lead.y + (target.y - lead.y) * share };
      center = { x: center.x + (lead.x - center.x) * share, y: center.y + (lead.y - center.y) * share };
      const left = Math.hypot(target.x - center.x, target.y - center.y) + Math.hypot(target.x - lead.x, target.y - lead.y);
      if (reducedMotion.matches || (!drift && left < 0.4)) {
        center = { ...target };
        lead = { ...target };
        previousTime = 0;
      } else {
        previousTime = time;
        frame = requestAnimationFrame(step);
      }
      draw();
    }

    function moveTo(next: Point) {
      target = next;
      if (!frame) frame = requestAnimationFrame(step);
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      width = canvas?.clientWidth ?? 0;
      height = width * ratio;
      if (!canvas || !context || width === 0) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      target = { x: restCenter.x * width, y: restCenter.y * height };
      center = { ...target };
      lead = { ...target };
      draw();
    }

    // Мишка поруч із малюнком (на клітинку далі за його межі): центр іде за нею, інакше повертається у спокій.
    function onPointerMove(event: PointerEvent) {
      if (!canvas || reducedMotion.matches) return;
      const box = canvas.getBoundingClientRect();
      const margin = box.width / count;
      const near =
        event.clientX >= box.left - margin &&
        event.clientX <= box.right + margin &&
        event.clientY >= box.top - margin &&
        event.clientY <= box.bottom + margin;
      touched = near && event.pointerType !== "mouse";
      if (near) {
        moveTo({
          x: Math.min(Math.max(event.clientX - box.left, 0), width),
          y: Math.min(Math.max(event.clientY - box.top, 0), height),
        });
      } else {
        moveTo({ x: restCenter.x * width, y: restCenter.y * height });
      }
    }

    function onPointerRest() {
      touched = false;
      moveTo({ x: restCenter.x * width, y: restCenter.y * height });
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    // За межами екрана кадрів не крутимо.
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (drifting() && !frame) {
        previousTime = 0;
        frame = requestAnimationFrame(step);
      }
    });
    viewport.observe(canvas);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerRest);
    window.addEventListener("pointercancel", onPointerRest);
    document.documentElement.addEventListener("pointerleave", onPointerRest);
    return () => {
      observer.disconnect();
      viewport.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerRest);
      window.removeEventListener("pointercancel", onPointerRest);
      document.documentElement.removeEventListener("pointerleave", onPointerRest);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Пропорція задана одразу, щоб місце під малюнок було ще до скрипта і сторінка не стрибала.
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full ${className}`}
      style={{ aspectRatio: 1 / ratio }}
    />
  );
}
