// Читання кейсів для превʼю чернеток: прямо з GitHub, тож правки з адмінки видно ще до нового деплою.
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import config, { githubRepo } from "../../../keystatic.config";
import { diskReader, loadCase } from "./cases";

/** Cookie, яку Keystatic ставить після входу через GitHub. Окремого токена не створюємо. */
export const tokenCookie = "keystatic-gh-access-token";
/** Гілок немає: уся робота в main. */
export const branch = "main";
export const repo = `${githubRepo.owner}/${githubRepo.name}` as const;

// Картинки нового кейсу вже лежать у репозиторії, але на сайті їх ще немає до деплою.
const rawImage = (src: string) =>
  src.startsWith("/images/") ? `https://raw.githubusercontent.com/${repo}/${branch}/public${src}` : src;

// Markdoc віддає дерево з тегами; картинки в тексті мають атрибут src.
function rewriteImages(node: unknown): void {
  if (Array.isArray(node)) return node.forEach(rewriteImages);
  if (!node || typeof node !== "object") return;
  const tag = node as { name?: unknown; attributes?: { src?: unknown; srcSet?: unknown }; children?: unknown };
  if (tag.name === "img" && typeof tag.attributes?.src === "string") {
    tag.attributes.src = rawImage(tag.attributes.src);
  }
  if (tag.name === "source" && typeof tag.attributes?.srcSet === "string") {
    tag.attributes.srcSet = rawImage(tag.attributes.srcSet);
  }
  rewriteImages(tag.children);
}

/**
 * Кейс для превʼю: разом із чернеткою і з найновішою версією. Локально читає файли на диску, на сайті — GitHub
 * із токеном editor-а. Без дійсного токена відправляє в адмінку, щоб увійти знову.
 */
export async function readCasePreview(slug: string) {
  if (config.storage.kind === "local") return loadCase(diskReader, slug, { includeDraft: true });

  const token = (await cookies()).get(tokenCookie)?.value;
  if (!token) redirect("/keystatic");

  let entry;
  try {
    entry = await loadCase(createGitHubReader(config, { repo, ref: branch, token }), slug, { includeDraft: true });
  } catch {
    // Токен минув або GitHub не відповів: адмінка оновить вхід.
    redirect("/keystatic");
  }
  if (!entry) return null;

  rewriteImages(entry.body);
  return {
    ...entry,
    cover: entry.cover && rawImage(entry.cover),
    ogImage: entry.ogImage && rawImage(entry.ogImage),
  };
}
