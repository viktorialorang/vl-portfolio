import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Keystatic · Viktoria Lorang",
  robots: { index: false },
};

export const instant = false;

// Окремий кореневий layout: адмінка на весь екран, без шапки, футера й стилів сайту.
export default function KeystaticRootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {/* Адмінка читає адресу в браузері, тож наперед її не малюємо. */}
        <Suspense>{children}</Suspense>
      </body>
    </html>
  );
}
