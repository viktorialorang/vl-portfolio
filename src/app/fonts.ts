// Шрифти проєкту. Окремий файл, щоб ті самі шрифти міг підключити Storybook.
import { Geist, Instrument_Serif } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "cyrillic"],
});

// Тільки для слова-акценту в заголовку. Кирилиці в цього шрифту немає.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
});

export const fontVariables = `${geist.variable} ${instrumentSerif.variable}`;
