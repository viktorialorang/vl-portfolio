import { draftMode, cookies } from "next/headers";
import { redirect } from "next/navigation";
import config from "../../../../keystatic.config";
import { repo, tokenCookie } from "../../_data/preview";

/**
 * Вхід у режим превʼю: сюди веде кнопка Preview в адмінці (`previewUrl` у keystatic.config.ts).
 * Пускаємо лише того, у кого є доступ на запис до репозиторію: перевіряємо токен із cookie Keystatic.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  // Адресу для переходу будуємо самі зі slug, а не беремо з запиту: так не буде переходу на чужий сайт.
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Invalid slug", { status: 400 });

  // Локально адмінка працює з файлами на комп'ютері, токена немає, і перевіряти нічого.
  if (config.storage.kind === "github") {
    const token = (await cookies()).get(tokenCookie)?.value;
    if (!token) redirect("/keystatic");

    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    // Токен минув: адмінка оновить вхід.
    if (res.status === 401) redirect("/keystatic");
    const access = res.ok ? ((await res.json()) as { permissions?: { push?: boolean; admin?: boolean } }) : null;
    if (!access?.permissions?.push && !access?.permissions?.admin) {
      return new Response("Preview is only for editors of this site.", { status: 403 });
    }
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
