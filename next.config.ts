import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 404 для невідомих адрес: src/app/global-not-found.tsx (кореневих layout два).
  experimental: { globalNotFound: true },
  // Дозволяє відкривати dev-сервер за адресою 127.0.0.1, а не лише localhost.
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
  // Головна, /work і сторінки кейсів читають content/cases під час роботи сайту (коли оновлюють кеш).
  // Next.js сам не бачить, які це файли, і без цього рядка на Vercel їх немає: кейси зникають.
  outputFileTracingIncludes: { "/*": ["./content/cases/**/*"] },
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
