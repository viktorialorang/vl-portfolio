"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type NavigationItem = {
  label: string;
  href: string;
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
};

const defaultItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Contact me", href: "/contact" },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const toggleStyles =
  "inline-flex cursor-pointer items-center gap-2 rounded-control border border-ink-muted px-4 py-3 text-control text-ink transition-colors hover:border-ink hover:bg-accent-soft md:hidden";

// Класи max-md: діють лише на вузькому екрані: там список стає панеллю поверх контенту.
const listStyles = {
  base: "flex gap-2 max-md:absolute max-md:top-full max-md:right-0 max-md:z-10 max-md:mt-2 max-md:w-max max-md:flex-col max-md:rounded-card max-md:border max-md:border-line max-md:bg-surface max-md:p-2",
  closed: "max-md:hidden",
};

const linkStyles = {
  base: "block rounded-control px-3 py-3 text-body font-medium transition-colors hover:bg-accent-soft hover:text-accent max-md:px-8",
  idle: "text-ink",
  active: "text-accent underline decoration-2 underline-offset-8",
};

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-4 shrink-0"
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
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Фокус повертаємо на кнопку, щоб клавіатура не губила місце на сторінці.
      toggleRef.current?.focus();
    }

    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className="relative flex justify-end"
      onBlur={(event) => {
        // Фокус пішов далі по сторінці: меню не повинно лишатися поверх контенту.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        className={`${toggleStyles} ${focusRing}`}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon open={open} />
        {menuLabel}
      </button>
      <ul id={listId} className={`${listStyles.base} ${open ? "" : listStyles.closed}`}>
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${linkStyles.base} ${active ? linkStyles.active : linkStyles.idle} ${focusRing}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
