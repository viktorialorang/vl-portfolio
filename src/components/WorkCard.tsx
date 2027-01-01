import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне речення. */
  description: string;
  /** Мітки роботи одним рядком, наприклад «UX/UI · Mobile app». */
  tags?: string;
  /** Картинка обкладинки: імпортована або адреса з `public/` (кейси Keystatic). Поки її немає, показується світла заглушка. */
  cover?: StaticImageData | string;
  /** `default`: пропорція `aspect-cover`. `compact`: `aspect-cover-compact` для вузьких карток. */
  coverSize?: "default" | "compact";
  /** Опис обкладинки. Лишай порожнім, якщо вона лише прикрашає й нічого не додає до назви. */
  coverAlt?: string;
  /** Куди веде картка. */
  href: string;
  /** Рівень заголовка: залежить від місця картки на сторінці. */
  headingLevel?: 2 | 3;
};

// Контур малюємо на всій картці, коли у фокусі посилання всередині неї.
const cardStyles = {
  base: "group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface outline-0 outline-offset-2 outline-accent transition-[color,background-color,border-color,outline-width,translate,scale] duration-200 hover:border-accent has-focus-visible:border-accent has-focus-visible:outline-2 active:border-accent active:bg-accent-soft motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 motion-safe:active:scale-98",
};

// after: растягує клікабельну ділянку посилання на всю картку.
const linkStyles = {
  base: "after:absolute after:inset-0 focus-visible:outline-hidden",
};

// Обкладинка плавно збільшується при наведенні та фокусі. motion-safe: не рухаємо її,
// якщо в налаштуваннях пристрою ввімкнено зменшення руху.
const coverStyles = {
  base: "w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-has-focus-visible:scale-105",
};

const coverSizes = {
  default: "aspect-cover",
  compact: "aspect-cover-compact",
};

/** Картка роботи: обкладинка, назва й короткий опис. Клікабельна вся. */
export function WorkCard({
  title,
  description,
  tags,
  cover,
  coverSize = "default",
  coverAlt = "",
  href,
  headingLevel = 3,
}: WorkCardProps) {
  const descriptionId = useId();
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className={cardStyles.base}>
      {cover ? (
        // Рамка обрізає збільшену картинку, щоб вона не заходила на текст.
        <div className="overflow-hidden">
          {/* data-parallax: на сайті обкладинка трохи рухається за скролом (усередині `Reveal`). */}
          <div data-parallax>
            <Image
              src={cover}
              alt={coverAlt}
              // Для адреси з public/ Next.js не знає розмірів картинки. Пропорцію все одно задає клас.
              {...(typeof cover === "string" && { width: 768, height: 480 })}
              sizes="(min-width: 768px) 33vw, 100vw"
              className={`${coverStyles.base} ${coverSizes[coverSize]}`}
            />
          </div>
        </div>
      ) : (
        <div aria-hidden="true" className={`w-full bg-accent-soft ${coverSizes[coverSize]}`} />
      )}
      <div className="flex flex-col gap-2 p-4">
        {tags && <p className="text-caption text-accent">{tags}</p>}
        <Heading className="text-heading text-ink transition-colors duration-200 group-hover:text-accent group-has-focus-visible:text-accent">
          {/* Назва посилання: назва роботи. Опис екранний читач читає після неї. */}
          <Link href={href} aria-describedby={descriptionId} className={linkStyles.base}>
            {title}
          </Link>
        </Heading>
        <p id={descriptionId} className="text-body text-ink-muted">
          {description}
        </p>
      </div>
    </article>
  );
}
