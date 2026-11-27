import type { Metadata } from "next";
import { ComingSoon } from "../_components/ComingSoon";

// Тимчасова сторінка: пошуковим системам її не показуємо.
export const metadata: Metadata = {
  title: "Work · Viktoria Lorang",
  robots: { index: false },
};

export default function WorkPage() {
  return <ComingSoon title="Work" activeHref="/work" />;
}
