import Link from "next/link";

type Language = "en" | "sv";

export type LanguageSwitchProps = {
  /** Мова поточної сторінки. */
  current?: Language;
  /** Адреса англійської версії. */
  enHref?: string;
  /** Адреса шведської версії. Поки її немає, SV не натискається. */
  svHref?: string;
};

const languages: { code: Language; label: string; name: string; unavailable: string }[] = [
  { code: "en", label: "EN", name: "English", unavailable: "English version is coming soon" },
  { code: "sv", label: "SV", name: "Svenska", unavailable: "Swedish version is coming soon" },
];

const itemStyles = {
  base: "block rounded-pill px-2 py-1 text-caption md:px-3 md:text-body",
  current: "bg-accent font-semibold text-surface",
  link: "font-medium text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  unavailable: "cursor-default font-medium text-ink-muted",
};

/** Перемикач мов EN | SV. */
export function LanguageSwitch({ current = "en", enHref = "/", svHref }: LanguageSwitchProps) {
  const hrefs = { en: enHref, sv: svHref };

  return (
    <ul aria-label="Language" className="flex gap-1 rounded-pill bg-accent-soft p-1">
      {languages.map((language) => {
        const href = hrefs[language.code];
        let item;

        if (language.code === current) {
          item = (
            <span aria-current="true" className={`${itemStyles.base} ${itemStyles.current}`}>
              <span aria-hidden="true">{language.label}</span>
              <span className="sr-only">{language.name}</span>
            </span>
          );
        } else if (href) {
          item = (
            <Link href={href} hrefLang={language.code} className={`${itemStyles.base} ${itemStyles.link}`}>
              <span aria-hidden="true">{language.label}</span>
              <span className="sr-only">{language.name}</span>
            </Link>
          );
        } else {
          item = (
            <span title={language.unavailable} className={`${itemStyles.base} ${itemStyles.unavailable}`}>
              <span aria-hidden="true">{language.label}</span>
              <span className="sr-only">{language.unavailable}</span>
            </span>
          );
        }

        return <li key={language.code}>{item}</li>;
      })}
    </ul>
  );
}
