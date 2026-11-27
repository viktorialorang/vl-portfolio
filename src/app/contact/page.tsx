import type { Metadata } from "next";
import { ComingSoon } from "../_components/ComingSoon";

// Тимчасова сторінка: пошуковим системам її не показуємо.
export const metadata: Metadata = {
  title: "Contact me · Viktoria Lorang",
  robots: { index: false },
};

export default function ContactPage() {
  return <ComingSoon title="Contact me" activeHref="/contact" />;
}
