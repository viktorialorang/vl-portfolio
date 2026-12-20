import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// У продакшені Keystatic кидає помилку вже під час створення обробника, якщо бракує змінних, і
// збірка падає. Тому без них обробник не створюємо. Локально він потрібен і без змінних: через нього
// створюється GitHub App.
const missingEnv =
  process.env.NODE_ENV === "production" &&
  !(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET
  );

const notConfigured = () => new Response("Keystatic is not configured yet", { status: 503 });

export const { GET, POST } = missingEnv
  ? { GET: notConfigured, POST: notConfigured }
  : makeRouteHandler({ config });
