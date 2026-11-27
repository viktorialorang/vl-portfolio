import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Пункти меню сайту. На широкому екрані стоять у ряд, на вузькому згортаються в кнопку меню.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`activeHref\` | немає | \`href\` пункту поточної сторінки |
| \`items\` | Home, Work, Contact me | пункти меню: \`label\` і \`href\` |
| \`menuLabel\` | \`Menu\` | напис на кнопці меню; у шведській версії передай переклад |
| \`ariaLabel\` | \`Main\` | назва навігації для екранних читачів |

### Варіанти і стани

Варіант один. Стани пункту:

- default: напис \`ink\`.
- hover: напис \`accent\` на фоні \`accent-soft\`.
- focus: контур \`accent\` з проміжком. Натисни Tab.
- активний: напис \`accent\` і лінія \`accent\` знизу, щоб пункт відрізнявся не лише кольором. Екранні читачі чують «поточна сторінка» (\`aria-current\`).

Вузький екран (нижче точки \`md\`):

- замість пунктів є кнопка меню без рамки (іконка й напис) з \`aria-expanded\`; наведення дає фон \`accent-soft\`, фокус із клавіатури — контур \`accent\`;
- відкрите меню лежить поверх контенту й не зсуває сторінку;
- закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням кнопки, вибором пункту, натисканням поза меню або переходом фокуса далі по сторінці.

Щоб перевірити в Storybook, вибери телефон кнопкою **Viewport** у верхній панелі.

### Контраст

| Пара | Контраст |
| --- | --- |
| \`ink\` на \`canvas\` / \`surface\` | 16,70:1 / 17,46:1 |
| активний \`accent\` на \`canvas\` / \`surface\` | 6,53:1 / 6,83:1 |
| hover: \`accent\` на \`accent-soft\` | 5,70:1 |
| контур фокуса \`accent\` на \`canvas\` / \`surface\` | 6,53:1 / 6,83:1 |
| напис кнопки меню \`ink\` на \`canvas\` | 16,70:1 |

### Токени

\`ink\`, \`accent\`,\`accent-soft\`, \`surface\`, \`line\` (рамка відкритого меню), \`text-body\`, \`text-control\` (кнопка меню), \`rounded-control\`, \`rounded-card\` (відкрите меню). Відступи: \`gap-2\`, \`p-2\`, \`mt-2\`, \`px-3\`, \`py-3\`, \`px-4\`, \`px-8\`; іконка \`size-4\`.

### Коли використовувати

- Для головного меню в шапці сайту. На сторінці одне таке меню.

### Коли не використовувати

- Для перемикача мов, посилань у тексті, кнопок дій і переліку робіт.
- Логотип і перемикач мов не входять у компонент: шапка ставить їх поруч.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="/work" />
\`\`\`

\`activeHref\` не визначається сам: шапка сайту передає адресу поточної сторінки.
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    // Макет маршрутизатора App Router: натискання на пункт не залишає історію.
    nextjs: { appDirectory: true },
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      control: { type: "select", labels: { "/": "Home", "/work": "Work", "/contact": "Contact me" } },
      options: ["/", "/work", "/contact"],
    },
    items: { control: false },
    menuLabel: { control: false },
    ariaLabel: { control: false },
  },
  args: { activeHref: "/" },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
