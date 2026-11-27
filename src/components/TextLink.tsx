import Link from "next/link";
import type { ReactNode } from "react";

export type TextLinkProps = {
  /** Напис. Стрілка додається сама. */
  children: ReactNode;
  /** Куди веде. */
  href: string;
};

const linkStyles = {
  base: "inline-flex items-center gap-2 rounded-control py-3 text-control text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
};

/** Текстове посилання зі стрілкою, наприклад «All work». */
export function TextLink({ children, href }: TextLinkProps) {
  return (
    <Link href={href} className={linkStyles.base}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
