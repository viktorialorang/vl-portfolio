import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import { PreviewBanner } from "@/app/_components/PreviewBanner";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Viktoria Lorang",
  description: "UX/UI designer portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      {/* Шапка й футер тут, на кожній сторінці. Сторінки їх не повторюють: docs/layout.md. */}
      <body>
        {/* Плашка лише в режимі превʼю чернеток; для відвідувачів її немає. */}
        <Suspense>
          <PreviewBanner />
        </Suspense>
        {/* Suspense: на адресах, невідомих наперед, меню читає адресу вже в браузері. */}
        <Suspense>
          <Header />
        </Suspense>
        {/* Перехід між сторінками: легке перетікання старого вмісту в новий (стилі в globals.css). */}
        <ViewTransition default="page-fade">{children}</ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
