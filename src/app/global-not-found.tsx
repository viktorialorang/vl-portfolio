// 404 для адрес, яких немає. Кореневих layout два (сайт і адмінка), тому сторінка сама збирає весь документ.
import type { Metadata } from "next";
import RootLayout from "./(site)/layout";
import { ComingSoon } from "./_components/ComingSoon";

export const metadata: Metadata = {
  title: "Page not found · Viktoria Lorang",
};

export default function GlobalNotFound() {
  return (
    <RootLayout params={Promise.resolve({})}>
      <ComingSoon title="Page not found" text="There is no page at this address." />
    </RootLayout>
  );
}
