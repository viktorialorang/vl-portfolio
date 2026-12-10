import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";

/** Шапка сайту: імʼя, меню й перемикач мов. Складена з компонентів дизайн-системи. */
export function SiteHeader({ activeHref }: { activeHref: string }) {
  return (
    <header className="border-b border-line px-6 py-2 md:px-12 md:py-4 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-control text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Viktoria Lorang
        </Link>
        {/* ml-auto тримає меню праворуч і після переносу: інакше відкрита панель виходить за край. */}
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <Navigation activeHref={activeHref} />
          {/* У макеті для телефона перемикача немає. */}
          <div className="hidden md:block">
            <LanguageSwitch current="en" />
          </div>
        </div>
      </div>
    </header>
  );
}
