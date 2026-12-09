import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { SiteLogo } from "./SiteLogo";

/** Шапка сайту: імʼя, меню й перемикач мов. Складена з компонентів дизайн-системи. */
export function SiteHeader({ activeHref }: { activeHref: string }) {
  return (
    <header className="px-4 py-6">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <SiteLogo />
        </Link>
        {/* ml-auto тримає меню праворуч і після переносу: інакше відкрита панель виходить за край. */}
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <Navigation activeHref={activeHref} />
          {/* Перемикач мов тимчасово прибрано. Щоб повернути: <LanguageSwitch current="en" /> з "@/components/LanguageSwitch". */}
        </div>
      </div>
    </header>
  );
}
