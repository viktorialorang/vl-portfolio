// Шрифти проєкту. Окремий файл, щоб ті самі шрифти міг підключити Storybook.
import { Geist } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "cyrillic"],
});

export const fontVariables = geist.variable;
