"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type NavigationItem = {
  label: string;
  href: string;
  /** Пункт видно, але він поки не веде нікуди. */
  disabled?: boolean;
};

export type NavigationProps = {
  /** Пункти меню по порядку. */
  items?: NavigationItem[];
  /** `href` пункту поточної сторінки. */
  activeHref?: string;
  /** Напис на кнопці меню на вузькому екрані. */
  menuLabel?: string;
  /** Назва навігації для екранних читачів. */
  ariaLabel?: string;
  /** Пояснення неактивного пункту: підказка й текст для екранних читачів. */
  disabledLabel?: string;
};

const defaultItems: NavigationItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const toggleStyles =
  "inline-flex cursor-pointer items-center rounded-control p-3 text-ink transition-colors hover:bg-accent-soft md:hidden";

// Класи max-md: діють лише на вузькому екрані: там список стає панеллю під кнопкою.
// Панель стоїть у потоці сторінки, тому зсуває вміст під шапкою, а не лягає поверх нього.
const listStyles = {
  base: "flex gap-2 max-md:mt-2 max-md:w-max max-md:flex-col max-md:rounded-card max-md:border max-md:border-line max-md:bg-surface max-md:p-2",
  closed: "max-md:hidden",
};

const linkStyles = {
  base: "block rounded-control px-3 py-3 text-body font-medium transition-colors hover:bg-accent-soft hover:text-accent max-md:px-8",
  idle: "text-ink",
  active: "text-accent underline decoration-2 underline-offset-8",
};

const disabledStyles = "block cursor-default px-3 py-3 text-body font-medium text-ink-muted max-md:px-8";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-6 shrink-0"
    >
      <path d={open ? "M4 4l8 8M12 4l-8 8" : "M2 4h12M2 8h12M2 12h12"} />
    </svg>
  );
}

/** Пункти меню сайту. На вузькому екрані згортаються в кнопку. */
export function Navigation({
  items = defaultItems,
  activeHref,
  menuLabel = "Menu",
  ariaLabel = "Main",
  disabledLabel = "coming soon",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  // Чи прийшла зміна фокуса від миші або дотику.
  const pointerRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    pointerRef.current = false;

    function onKeyDown(event: KeyboardEvent) {
      pointerRef.current = false;
      if (event.key !== "Escape") return;
      setOpen(false);
      // Фокус повертаємо на кнопку, щоб клавіатура не губила місце на сторінці.
      toggleRef.current?.focus();
    }

    function onPointerDown() {
      pointerRef.current = true;
    }

    // Закриваємо після натискання, а не на його початку: інакше вміст зсувається
    // з-під пальця раніше, ніж спрацює кнопка чи посилання під ним.
    function onClick(event: MouseEvent) {
      pointerRef.current = false;
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className="flex justify-end max-md:flex-col max-md:items-end"
      onBlur={(event) => {
        // Фокус із клавіатури пішов далі по сторінці: меню закривається.
        // Для миші й дотику це робить обробник натискання вище.
        if (!pointerRef.current && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={menuLabel}
        className={`${toggleStyles} ${focusRing}`}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon open={open} />
      </button>
      <ul id={listId} className={`${listStyles.base} ${open ? "" : listStyles.closed}`}>
        {items.map((item) => {
          const active = item.href === activeHref;
          if (item.disabled) {
            return (
              <li key={item.href}>
                <span title={disabledLabel} className={disabledStyles}>
                  {item.label}
                  <span className="sr-only"> ({disabledLabel})</span>
                </span>
              </li>
            );
          }
          // Якорі — звичайним посиланням: Link не прокручує вдруге, коли адреса вже має цей якір.
          const Tag = item.href.includes("#") ? "a" : Link;
          return (
            <li key={item.href}>
              <Tag
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${linkStyles.base} ${active ? linkStyles.active : linkStyles.idle} ${focusRing}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Tag>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
