import { Sparkle } from "@/app/_components/Sparkle";
import { Navigation } from "@/components/Navigation";

/**
 * Шапка сайту: імʼя із зірочкою й меню. Стоїть у `src/app/layout.tsx`, тому поточної сторінки не знає й пункт не підсвічує. Перемикач мов (`LanguageSwitch`) поки прибраний: додати поруч із `Navigation`,
 * коли буде шведська версія (див. docs/homepage.md).
 */
// Work неактивний, доки на сторінці немає секцій робіт: тоді прибрати disabled.
const menu = [
  { label: "Work", href: "/#work", disabled: true },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  return (
    <header className="border-b border-line px-6 py-2 md:px-12 md:py-4 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-x-4">
        {/* Звичайне посилання, а не Link: головна відкривається наново, зверху і з порожньою формою. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="rounded-control text-control md:text-heading max-md:flex max-md:h-12 max-md:items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex items-start gap-1">
            Viktoria Lorang
            <Sparkle className="size-3" />
          </span>
        </a>
        {/* Меню завжди в один ряд з іменем; на телефоні ім'я менше (text-control), щоб усе вмістилося. */}
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <Navigation items={menu} collapsible={false} />
        </div>
      </div>
    </header>
  );
}
