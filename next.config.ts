import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 404 для невідомих адрес: src/app/global-not-found.tsx (кореневих layout два).
  experimental: { globalNotFound: true },
  // Дозволяє відкривати dev-сервер за адресою 127.0.0.1, а не лише localhost.
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
  // Сторінка кейсу читає content/cases під час роботи сайту (коли оновлює кеш). Next.js сам не бачить,
  // які це файли, і без цього рядка на Vercel їх немає: сторінки кейсів віддають 404.
  outputFileTracingIncludes: { "/work/*": ["./content/cases/**/*"] },
  // Storybook лежить у public/storybook. Next.js не відкриває index.html за адресою теки, а відносні
  // шляхи Storybook працюють лише з повної адреси файлу. Тому тут перехід, а не підміна вмісту.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
