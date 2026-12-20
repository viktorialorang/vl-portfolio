// Кейси портфоліо: файли content/cases/*.mdoc, редагуються в адмінці /keystatic.
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import config from "../../../keystatic.config";

const reader = createReader(process.cwd(), config);

/** Адреси опублікованих кейсів (без чернеток) у порядку з поля Order. */
export async function listCaseSlugs() {
  const cases = await reader.collections.work.all();
  return cases
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug }) => slug);
}

/** Опубліковані кейси для карток, у порядку з поля Order. */
export async function listCaseCards() {
  "use cache";
  if (process.env.NODE_ENV === "development") cacheLife("seconds");

  const cases = await reader.collections.work.all();
  return cases
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      summary: entry.summary,
      tags: [...entry.tags],
      cover: entry.cover,
      coverAlt: entry.coverAlt,
    }));
}

/** Кейс за адресою або null (немає чи чернетка). `body` — готове дерево Markdoc, порожній текст дає `hasBody: false`. */
export async function readCase(slug: string) {
  "use cache";
  // Локально правки у файлах видно за кілька секунд; на сайті вміст оновлюється з кожним деплоєм.
  if (process.env.NODE_ENV === "development") cacheLife("seconds");

  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  return {
    title: entry.title,
    role: entry.role,
    year: entry.year,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: entry.cover,
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
    hasBody: node.children.length > 0,
    // Кеш приймає лише прості обʼєкти, а Markdoc повертає класи.
    body: JSON.parse(JSON.stringify(Markdoc.transform(node))) as ReturnType<typeof Markdoc.transform>,
  };
}
