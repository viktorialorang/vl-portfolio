import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

// Сторінки MDX не проходять через декоратори, тому змінні шрифтів потрібні й на <html>.
if (typeof document !== "undefined") {
  document.documentElement.classList.add(...fontVariables.split(" ").filter(Boolean));
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={fontVariables}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
