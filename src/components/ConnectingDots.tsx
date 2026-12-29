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
/** Наскільки швидко центр наздоганяє мишку (частка шляху за кадр). */
const follow = 0.18;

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
        if (dot.weight < 0.2) continue;
        context.globalAlpha = Math.min(1, dot.weight * 1.2);
        context.beginPath();
        context.moveTo(center.x, center.y);
        context.lineTo(dot.x, dot.y);
        context.stroke();
      }

      for (const dot of dots) {
        if (dot.weight > 0.12) {
          // Активні точки: менші зірочки, світліші й прозоріші за центральну.
          const size = (3.5 + dot.weight * 5.5) / starRadius;
          context.globalAlpha = 0.45 + dot.weight * 0.3;
          context.fillStyle = activeColor;
          context.save();
          context.translate(dot.x, dot.y);
          context.rotate(starTilt);
          context.scale(size, size);
          context.fill(star);
          context.restore();
        } else {
          context.globalAlpha = 0.35;
          context.fillStyle = restColor;
          context.beginPath();
          context.arc(dot.x, dot.y, 2.1 + dot.weight * 3.9, 0, Math.PI * 2);
          context.fill();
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
    function step() {
      frame = 0;
      const dx = target.x - center.x;
      const dy = target.y - center.y;
      if (reducedMotion.matches || Math.hypot(dx, dy) < 0.2) {
        center = { ...target };
      } else {
        center = { x: center.x + dx * follow, y: center.y + dy * follow };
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
      moveTo({ x: restCenter.x * width, y: restCenter.y * height });
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerRest);
    window.addEventListener("pointercancel", onPointerRest);
    document.documentElement.addEventListener("pointerleave", onPointerRest);
    return () => {
      observer.disconnect();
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
