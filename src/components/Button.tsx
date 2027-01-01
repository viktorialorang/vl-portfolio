"use client";

import Link from "next/link";
import { useId, type MouseEvent, type MouseEventHandler, type ReactNode } from "react";

export type ButtonProps = {
  /** Напис. Стрілку не додавай у текст: для неї є `arrow`. */
  children: ReactNode;
  /** `primary`: головна дія на кольорі accent. `secondary`: без заливки, з межею. `text`: другорядна дія без заливки й межі. */
  variant?: "primary" | "secondary" | "text";
  /** `md`: звичайний. `lg`: великий. */
  size?: "md" | "lg";
  /** Дія недоступна. Кнопка лишається у фокусі (`aria-disabled`), але не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, чому дія недоступна. Передавай разом із `disabled`. */
  disabledReason?: string;
  /** Стрілка після напису. */
  arrow?: boolean;
  /** На телефоні (до `md`) кнопка на всю ширину. */
  fullWidthMobile?: boolean;
  /** Куди веде. Якщо задано, це посилання, інакше кнопка. */
  href?: string;
  /** Завантажити файл за `href` замість переходу (наприклад, CV). */
  download?: boolean;
  /** Тип кнопки без `href`. */
  type?: "button" | "submit";
  /** Обробник натискання. У вимкненому стані не викликається. */
  onClick?: MouseEventHandler<HTMLElement>;
};

// Контур фокусу завжди є з шириною 0, тому зʼявляється плавно, а не стрибком.
const base =
  "inline-flex items-center justify-center gap-2 rounded-control border text-control outline-0 outline-offset-2 outline-accent transition-[color,background-color,border-color,outline-width,opacity,translate,scale] duration-200 focus-visible:outline-2";

// Наведення піднімає на 1 px, натискання трохи стискає (не за зменшення руху) і приглушує (завжди).
const interactive = "cursor-pointer active:opacity-80 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-97";

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

const enabledStyles = {
  primary: "border-accent bg-accent text-surface hover:border-accent-hover hover:bg-accent-hover",
  secondary: "border-ink-muted text-accent hover:border-accent hover:bg-accent-soft active:border-accent active:bg-accent-soft",
  text: "border-transparent text-ink hover:bg-accent-soft active:bg-accent-soft",
};

const disabledStyles = {
  primary: "cursor-not-allowed border-accent-soft bg-accent-soft text-ink-muted",
  secondary: "cursor-not-allowed border-line text-ink-muted",
  text: "cursor-not-allowed border-transparent text-ink-muted",
};

/** Кнопка або посилання, оформлене як кнопка. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  arrow = false,
  fullWidthMobile = false,
  href,
  download = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const className = `${base} ${sizes[size]} ${disabled ? disabledStyles[variant] : `${interactive} ${enabledStyles[variant]}`}`;
  const content = (
    <>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  );

  // Атрибут disabled не ставимо, тому натискання (також Enter і пробіл) зупиняємо тут.
  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  let control: ReactNode;

  if (href && !disabled) {
    // Файли та якорі віддаємо звичайним посиланням: Link не прокручує вдруге, коли адреса вже має цей якір.
    control = download || href.includes("#") ? (
      <a href={href} download={download} className={className} onClick={handleClick}>
        {content}
      </a>
    ) : (
      <Link href={href} className={className} onClick={handleClick}>
        {content}
      </Link>
    );
  } else {
    control = (
      <button
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={showReason ? reasonId : undefined}
        className={className}
        onClick={handleClick}
      >
        {content}
      </button>
    );
  }

  // Обгортка є завжди: коли disabled змінюється, кнопка не створюється заново й не губить фокус.
  return (
    <span className={`flex-col gap-2 ${fullWidthMobile ? "flex w-full md:inline-flex md:w-auto md:items-start" : "inline-flex items-start"}`}>
      {control}
      {showReason && (
        <span id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
