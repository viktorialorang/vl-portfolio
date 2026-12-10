// Work неактивний, доки на сторінці немає секцій робіт: тоді прибрати disabled.
const sections = [
  { label: "Work", href: "/#work", disabled: true },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const linkStyles =
  "inline-flex items-center rounded-control py-3 text-body font-medium text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Підвал сайту. Посилання на Behance додамо, коли підтвердиться адреса профілю. */
export function Footer() {
  return (
    <footer className="mt-section border-t border-line px-6 pt-8 pb-4 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-heading">Viktoria Lorang</p>
            <p className="text-body text-ink-muted">UX/UI designer · Karlstad, Sweden</p>
          </div>
          <a href="https://www.linkedin.com/in/viktoria-lorang-49057417a" className={`self-start md:self-auto ${linkStyles}`}>
            LinkedIn <span aria-hidden="true">&nbsp;↗</span>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-line pt-4">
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
                    <a href={section.href} className={linkStyles}>
                      {section.label}
                    </a>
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
