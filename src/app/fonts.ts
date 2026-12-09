// Шрифти проєкту. Окремий файл, щоб ті самі шрифти міг підключити Storybook.
import { Geist, Mrs_Saint_Delafield } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "cyrillic"],
});

// Рукописний шрифт, схожий на підпис у лого. Тільки для слова-акценту в заголовку. Кирилиці в цього шрифту немає.
const script = Mrs_Saint_Delafield({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
});

export const fontVariables = `${geist.variable} ${script.variable}`;
