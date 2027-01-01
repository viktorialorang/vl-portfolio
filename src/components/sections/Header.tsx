import { Suspense } from "react";
import { Sparkle }from "@/app/_components/Sparkle";
import { Navigation } from "@/components/Navigation";

/**
 * Шапка сайту: імʼя із зірочкою й меню. Стоїть у `src/app/(site)/layout.tsx`, тому поточної сторінки не знає й пункт не підсвічує. Перемикач мов (`LanguageSwitch`) поки прибраний: додати поруч із `Navigation`,
 * коли буде шведська версія (див. docs/homepage.md).
 */
const menu = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  return (
    <header className="border-b border-line px-6 py-2 md:px-12 md:py-4 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-start justify-between gap-4 md:items-center">
        {/* Звичайне посилання, а не Link: головна відкривається наново, зверху і з порожньою формою. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="rounded-control text-heading max-md:flex max-md:h-12 max-md:items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex items-start gap-1">
            Viktoria Lorang
            <Sparkle className="size-3" />
          </span>
        </a>
        {/* На телефоні кнопка меню: Work, About, Contact відкриваються під шапкою й зсувають вміст. Тому імʼя й кнопка вирівняні по верху. */}
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          {/* Suspense лише для меню: на адресах, невідомих наперед, воно читає адресу вже в браузері.
              Заглушка тієї самої висоти, що й меню (кнопка 48 px, від md рядок посилань), щоб вміст не стрибав. */}
          <Suspense fallback={<div aria-hidden="true" className="h-12 text-body md:h-auto md:py-3">&nbsp;</div>}>
            <Navigation items={menu} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
