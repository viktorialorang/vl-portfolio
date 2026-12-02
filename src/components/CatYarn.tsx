"use client";

import { useEffect, useRef, useState } from "react";

// Розміри малюнка в одиницях SVG. Пропорція 320 × 400 збігається з aspect-portrait.
const WIDTH = 320;
const HEIGHT = 400;
const FLOOR = 350;
const RADIUS = 22;
const HOME = { x: 196, y: FLOOR - RADIUS };

// Рух клубка: прискорення падіння та паузи (с).
const GRAVITY = 1400;
const REST = 1.2;
const RETURN = 0.8;

type Point = { x: number; y: number };

/** Межі польоту: видима частина вікна в одиницях малюнка. floor: найнижче положення центра клубка. */
type Room = { left: number; right: number; top: number; floor: number };

type Throw = { target: Point; room: Room };

type Ball = Point & {
  room: Room;
  vx: number;
  vy: number;
  angle: number;
  /** home: біля лапи; fly: летить і котиться; rest: зупинився; back: повертається. */
  phase: "home" | "fly" | "rest" | "back";
  /** Скільки секунд триває поточна фаза. */
  time: number;
  from: Point;
  /** Куди кинути, щойно клубок повернеться. */
  next: Throw | null;
};

const startRoom: Room = { left: RADIUS, right: WIDTH - RADIUS, top: RADIUS, floor: HOME.y };

const startBall: Ball = {
  ...HOME, room: startRoom, vx: 0, vy: 0, angle: 0, phase: "home", time: 0, from: HOME, next: null,
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

// Що далі ціль, то довший політ.
const flightTime = (target: Point) => clamp(0.45 + Math.hypot(target.x - HOME.x, target.y - HOME.y) / 2000, 0.55, 0.9);

// Початкова швидкість, з якою клубок пролетить рівно через вказану точку.
const launchVelocity = (target: Point) => {
  const flight = flightTime(target);
  return {
    vx: (target.x - HOME.x) / flight,
    vy: (target.y - HOME.y - (GRAVITY * flight * flight) / 2) / flight,
  };
};

const thrown = ({ target, room }: Throw): Ball => ({ ...startBall, room, ...launchVelocity(target), phase: "fly" });

const goingBack = (ball: Ball, next: Throw | null): Ball => ({
  ...ball,
  phase: "back",
  time: 0,
  from: { x: ball.x, y: ball.y },
  next,
});

function step(ball: Ball, dt: number): Ball {
  const time = ball.time + dt;

  if (ball.phase === "rest") {
    return time < REST ? { ...ball, time } : goingBack(ball, null);
  }

  if (ball.phase === "back") {
    // Якщо вже чекає новий кидок, клубок повертається швидше.
    const progress = Math.min(time / (ball.next ? RETURN / 3 : RETURN), 1);
    const eased = progress * progress * (3 - 2 * progress);
    const x = ball.from.x + (HOME.x - ball.from.x) * eased;
    const y = ball.from.y + (HOME.y - ball.from.y) * eased;
    if (progress === 1) return ball.next ? thrown(ball.next) : { ...startBall, angle: ball.angle };
    return { ...ball, x, y, time, angle: ball.angle + (x - ball.x) / RADIUS };
  }

  let { vx, vy } = ball;
  vy += GRAVITY * dt;
  let x = ball.x + vx * dt;
  let y = ball.y + (vy - (GRAVITY * dt) / 2) * dt;

  // Відскоки від країв екрана та підлоги.
  const { left, right, top, floor } = ball.room;
  if (x < left || x > right) {
    x = clamp(x, left, right);
    vx *= -0.7;
  }
  if (y < top) {
    y = top;
    vy = Math.abs(vy) * 0.5;
  }
  if (y >= floor) {
    y = floor;
    vy = vy > 90 ? -vy * 0.55 : 0;
    vx *= vy === 0 ? Math.exp(-2.5 * dt) : 0.85;
  }

  const angle = ball.angle + (x - ball.x) / RADIUS;
  const stopped = y === floor && vy === 0 && Math.abs(vx) < 12;
  // Обмеження часу страхує від нескінченного руху.
  if (stopped || time > 6) return { ...ball, x, y, vx: 0, vy: 0, angle, phase: "rest", time: 0 };
  return { ...ball, x, y, vx, vy, angle, time };
}

// Пунктир, який показує, куди полетить клубок.
function aimPath(target: Point) {
  const { vx, vy } = launchVelocity(target);
  const flight = flightTime(target);
  return Array.from({ length: 25 }, (_, index) => {
    const t = (flight * index) / 24;
    const x = HOME.x + vx * t;
    const y = HOME.y + vy * t + (GRAVITY * t * t) / 2;
    return `${index ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

// Зсув зіниці в бік точки, не більше ніж на 4 одиниці.
function pupil(eye: Point, look: Point) {
  const dx = look.x - eye.x;
  const dy = look.y - eye.y;
  const length = Math.hypot(dx, dy) || 1;
  return { cx: eye.x + (dx / length) * 4, cy: eye.y + (dy / length) * 4 };
}

const eyes = [
  { x: 82, y: 207 },
  { x: 126, y: 207 },
];

export type CatYarnProps = {
  /** Назва ілюстрації для екранних читачів. */
  label?: string;
  /** Підказка під котиком. */
  hint?: string;
  /** Розташування в макеті. Розмір і пропорції компонент задає сам. */
  className?: string;
};

/** Мальований котик, який кидає клубок туди, куди натиснув користувач, у межах усього екрана. */
export function CatYarn({
  label = "A cat with a ball of yarn. Press to throw the ball.",
  hint = "Click anywhere to throw the yarn",
  className = "",
}: CatYarnProps) {
  const [ball, setBall] = useState<Ball>(startBall);
  const [aim, setAim] = useState<Point | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const moving = ball.phase !== "home";

  useEffect(() => {
    if (!moving) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = clamp((now - last) / 1000, 0, 1 / 30);
      last = now;
      setBall((current) => (current.phase === "home" ? current : step(current, dt)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [moving]);

  // Мишка й натискання відстежуються на всій сторінці, тому поле кидка дорівнює екрану.
  useEffect(() => {
    // Кнопки, посилання й поля працюють як зазвичай: натискання на них клубок не кидає.
    const isBusy = (node: EventTarget | null) => {
      if (!(node instanceof Element)) return false;
      if (buttonRef.current?.contains(node)) return false;
      return node.closest("a, button, input, textarea, select, label, summary") !== null;
    };

    // Точка на екрані в одиницях малюнка та межі видимої частини вікна.
    // Повертає null, коли котика не видно.
    const measure = (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      const matrix = svg?.getScreenCTM();
      if (!svg || !matrix) return null;
      const box = svg.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      if (box.bottom < 0 || box.top > clientHeight) return null;
      const inverse = matrix.inverse();
      const convert = (x: number, y: number) => new DOMPoint(x, y).matrixTransform(inverse);
      const start = convert(0, 0);
      const end = convert(clientWidth, clientHeight);
      const point = convert(clientX, clientY);
      const left = start.x + RADIUS;
      const right = end.x - RADIUS;
      const top = Math.min(start.y + RADIUS, HOME.y);
      const bottom = Math.max(end.y - RADIUS, HOME.y);
      const target = { x: clamp(point.x, left, right), y: clamp(point.y, top, bottom) };
      // Якщо ціль нижча за котика, клубок падає до нижнього краю екрана, інакше на «підлогу» під котиком.
      const room: Room = { left, right, top, floor: target.y > HOME.y ? bottom : HOME.y };
      return { target, room };
    };

    const throwTo = (next: Throw) => {
      // За увімкненого зменшення руху клубок одразу опиняється на новому місці, без польоту.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setBall({ ...startBall, x: next.target.x, y: next.target.y });
        return;
      }
      setBall((current) => {
        const atHome = current.phase === "home" && current.x === HOME.x && current.y === HOME.y;
        return atHome ? thrown(next) : goingBack(current, next);
      });
    };

    const handleClick = (event: MouseEvent) => {
      // Виділення тексту мишкою не вважається кидком.
      if (isBusy(event.target) || window.getSelection()?.toString()) return;
      const measured = measure(event.clientX, event.clientY);
      if (!measured) return;
      // detail = 0: натиснуто з клавіатури, тоді напрямок випадковий.
      if (event.detail === 0) {
        const target = { x: 160 + Math.random() * 140, y: 40 + Math.random() * 220 };
        throwTo({ target, room: { ...measured.room, floor: HOME.y } });
        return;
      }
      throwTo(measured);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setAim(isBusy(event.target) ? null : (measure(event.clientX, event.clientY)?.target ?? null));
    };

    const hideAim = () => setAim(null);

    document.addEventListener("click", handleClick);
    document.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", hideAim);
    window.addEventListener("scroll", hideAim, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", hideAim);
      window.removeEventListener("scroll", hideAim);
    };
  }, []);

  const look = ball.phase === "home" ? (aim ?? ball) : ball;
  // Лапа махає на початку кидка.
  const swing = ball.phase === "fly" && ball.time < 0.3 ? -55 * Math.sin((Math.PI * ball.time) / 0.3) : 0;

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      className={`relative block aspect-portrait w-full cursor-pointer touch-manipulation rounded-media select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true"
        // Клубок і приціл виходять за межі малюнка. Малюнок не перехоплює натискання на те, що під ним.
        className="pointer-events-none relative z-10 block size-full overflow-visible"
      >
        <path d={`M16 ${FLOOR} Q160 ${FLOOR + 4} 304 ${FLOOR}`} fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-ink-muted" />

        {aim && ball.phase === "home" && (
          <g fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-ink-muted">
            <path d={aimPath(aim)} strokeDasharray="1 9" />
            <circle cx={aim.x} cy={aim.y} r="8" />
          </g>
        )}

        {/* Нитка тягнеться від лапи до клубка. */}
        <path
          d={`M150 ${FLOOR - 2} Q${(150 + ball.x) / 2} ${FLOOR + 14} ${ball.x} ${ball.y + RADIUS - 3}`}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="stroke-highlight"
        />
        {/* Кіт: лише «олівцевий» контур. Заливка кольору сторінки ховає лінії позаду. */}
        <g strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="fill-canvas stroke-ink">
          {/* Хвіст */}
          <path d="M60 334 C20 340 12 306 24 284 C32 268 18 252 28 242 C40 232 52 244 46 256 C38 272 56 282 46 302 C40 316 50 320 68 318" />
          {/* Тулуб */}
          <path d="M70 258 C48 282 42 326 60 342 C74 354 138 354 152 342 C166 324 160 282 138 258 Z" />
          {/* Задня лапа й передня ліва лапа */}
          <path d="M62 348 C42 346 44 316 66 308 C86 302 100 324 92 346" />
          <path d="M96 296 C94 320 94 334 92 346 C94 354 116 354 116 346 L116 308" />
          {/* Голова */}
          <path d="M56 196 C52 176 54 152 62 134 C74 142 84 152 90 162 C98 160 110 160 118 162 C126 150 136 140 148 134 C156 152 156 176 152 196 C166 232 144 268 104 268 C64 268 42 232 56 196 Z" />
        </g>

        <g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-ink">
          {/* Вуха всередині та смужки на лобі */}
          <path d="M65 150 L66 170 L80 164 M143 150 L142 170 L128 164" />
          <path d="M92 172 L95 184 M104 170 L104 185 M116 172 L113 184" />
          {/* Рот і вуса */}
          <path d="M104 232 L104 237 Q98 246 90 239 M104 237 Q110 246 118 239" />
          <path d="M70 230 L36 224 M70 239 L38 244 M138 230 L172 224 M138 239 L170 244" />
        </g>

        <path d="M97 224 Q104 221 111 224 Q108 231 104 232 Q100 231 97 224 Z" className="fill-highlight" />

        {eyes.map((eye) => (
          <g key={eye.x}>
            <ellipse cx={eye.x} cy={eye.y} rx="11" ry="12" strokeWidth="3" className="fill-canvas stroke-ink" />
            <circle {...pupil(eye, look)} r="6" className="fill-ink" />
          </g>
        ))}

        {/* Лапа, якою кіт кидає клубок. */}
        <path
          d="M126 290 C142 302 156 316 170 326 C182 336 172 352 158 346 C142 338 128 326 116 312"
          transform={`rotate(${swing} 122 298)`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-canvas stroke-ink"
        />

        {/* Клубок */}
        <g transform={`translate(${ball.x} ${ball.y}) rotate(${(ball.angle * 180) / Math.PI})`}>
          <circle r={RADIUS} className="fill-highlight" />
          <g fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-surface">
            <path d="M-19 -8 Q0 -2 12 -17 M-21 3 Q4 8 19 -9 M-15 15 Q8 14 21 2" />
            <path d="M-8 -19 Q6 0 -2 21 M-16 -13 Q-3 4 -11 17" />
          </g>
          <circle r={RADIUS} fill="none" strokeWidth="3" className="stroke-ink" />
        </g>
      </svg>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-3 px-4 text-center text-caption text-ink-muted">
        {hint}
      </span>
    </button>
  );
}
