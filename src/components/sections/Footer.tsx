import Link from "next/link";
import { Sparkle } from "@/app/_components/Sparkle";

// Work неактивний, доки на сторінці немає секцій робіт: тоді прибрати disabled.
const sections = [
  { label: "Work", href: "/work", disabled: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const linkStyles =
  "inline-flex items-center rounded-control py-3 text-body font-medium text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Підвал сайту. Behance поки неактивний: посилання додамо, коли підтвердиться адреса профілю. */
export function Footer() {
  return (
    <footer className="mt-section border-t border-line px-6 pt-8 pb-4 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="inline-flex items-start gap-1 text-heading">
              Viktoria Lorang
              <Sparkle className="size-3" />
            </p>
            <p className="text-body text-ink-muted">UX/UI designer · Karlstad, Sweden</p>
          </div>
          <div className="flex gap-6 self-start md:self-auto">
            <a href="https://www.linkedin.com/in/viktoria-lorang-49057417a" className={linkStyles}>
              LinkedIn <span aria-hidden="true">&nbsp;↗</span>
            </a>
            <span title="coming soon" className="inline-flex cursor-default items-center py-3 text-body font-medium text-ink-muted">
              Behance <span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only"> (coming soon)</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col items-start gap-1 border-t border-line pt-4 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-4">
          <p className="text-caption text-ink-muted">© Viktoria Lorang</p>
          <nav aria-label="Footer">
            <ul className="flex gap-6">
              {sections.map((section) => (
                <li key={section.href}>
                  {section.disabled ? (
                    <span title="coming soon" className="inline-flex cursor-default items-center py-3 text-body font-medium text-ink-muted">
                      {section.label}
                      <span className="sr-only"> (coming soon)</span>
                    </span>
                  ) : (
                    <Link href={section.href} className={linkStyles}>
                      {section.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
