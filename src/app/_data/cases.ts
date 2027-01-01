// Кейси портфоліо: файли content/cases/*.mdoc, редагуються в адмінці /keystatic.
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import { existsSync } from "node:fs";
import { join } from "node:path";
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

// Версії широких картинок для телефона лежать окремо, у public/images/work-mobile/: теку public/images/work/<slug>/
// веде Keystatic і при збереженні кейсу може прибрати з неї файли, яких немає в тексті.
// Усі картинки тексту отримують `loading="lazy"`: інакше браузер тягне їх уже з головної, коли наперед підвантажує кейс.
function prepareImages(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(prepareImages);
  if (!node || typeof node !== "object") return node;
  const tag = node as { name?: string; attributes?: { src?: unknown }; children?: unknown };
  if (tag.name !== "img") return tag.children ? { ...tag, children: prepareImages(tag.children) } : tag;

  const img = { ...tag, attributes: { ...tag.attributes, loading: "lazy" } };
  const src = tag.attributes?.src;
  if (typeof src === "string" && src.startsWith("/images/work/") && src.includes("-wide.")) {
    const file = src.slice("/images/work/".length);
    if (existsSync(join(process.cwd(), "public", "images", "work-mobile", file))) {
      const source = {
        $$mdtype: "Tag",
        name: "source",
        attributes: { media: "(max-width: 47.99rem)", srcSet: `/images/work-mobile/${file}` },
        children: [],
      };
      return { $$mdtype: "Tag", name: "picture", attributes: {}, children: [source, img] };
    }
  }
  return img;
}

/** Звідки читати кейси: з файлів на диску або (у превʼю) з GitHub. */
// Нам потрібне лише читання одного кейсу: так підходять і читач файлів, і читач GitHub.
export type CaseReader = { collections: { work: Pick<typeof reader.collections.work, "read"> } };
/** Читач файлів на диску (для превʼю в локальному режимі). */
export const diskReader: CaseReader = reader;

/** Кейс із читача або null (немає, а чернетка лише з `includeDraft`). `body` — готове дерево Markdoc, порожній текст дає `hasBody: false`. */
export async function loadCase(source: CaseReader, slug: string, { includeDraft = false } = {}) {
  const entry = await source.collections.work.read(slug);
  if (!entry || (entry.draft && !includeDraft)) return null;
  const { node } = await entry.content();
  return {
    draft: entry.draft,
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
    body: prepareImages(JSON.parse(JSON.stringify(Markdoc.transform(node)))) as ReturnType<typeof Markdoc.transform>,
  };
}

/** Опублікований кейс за адресою або null (немає чи чернетка). Для відвідувачів: з кешем. */
export async function readCase(slug: string) {
  "use cache";
  // Локально правки у файлах видно за кілька секунд; на сайті вміст оновлюється з кожним деплоєм.
  if (process.env.NODE_ENV === "development") cacheLife("seconds");

  return loadCase(reader, slug);
}
