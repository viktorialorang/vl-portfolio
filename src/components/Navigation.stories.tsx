import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Пункти меню сайту. На широкому екрані стоять у ряд. За замовчуванням на вузькому екрані згортаються в кнопку меню; з \`collapsible={false}\` (так зроблено в шапці сайту) завжди стоять в один ряд.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`activeHref\` | адреса сторінки | \`href\` пункту поточної сторінки; без нього береться з адреси |
| \`items\` | Work, About, Contact | пункти меню: \`label\` і \`href\` |
| \`collapsible\` | \`true\` | чи згортається меню в кнопку на вузькому екрані; \`false\` лишає пункти в один ряд, тісніше |
| \`menuLabel\` | \`Menu\` | напис на кнопці меню (лише з \`collapsible\`); у шведській версії передай переклад |
| \`ariaLabel\` | \`Main\` | назва навігації для екранних читачів |
| \`disabledLabel\` | \`coming soon\` | пояснення неактивного пункту; у шведській версії передай переклад |

### Варіанти і стани

Варіант один. Стани пункту:

- default: напис \`ink\`.
- неактивний (\`disabled: true\` у пункті): напис \`ink-muted\`, не посилання, без hover і фокуса; екранні читачі чують пояснення з \`disabledLabel\`.
- hover: напис \`accent\` на фоні \`accent-soft\`.
- focus: контур \`accent\` з проміжком. Натисни Tab.
- активний: напис \`accent\` і лінія \`accent\` знизу, щоб пункт відрізнявся не лише кольором. Екранні читачі чують «поточна сторінка» (\`aria-current\`).

Вузький екран (нижче точки \`md\`), якщо \`collapsible\` не вимкнено:

- замість пунктів є кнопка меню без рамки (іконка й напис) з \`aria-expanded\`; наведення дає фон \`accent-soft\`, фокус із клавіатури — контур \`accent\`;
- відкрите меню стоїть під кнопкою й зсуває вміст під шапкою вниз, нічого не перекриваючи;
- закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням кнопки, вибором пункту, натисканням поза меню або переходом фокуса далі по сторінці.

З \`collapsible={false}\` кнопки меню немає: пункти стоять в один ряд, на вузькому екрані з меншими боковими відступами (\`px-1\`), щоб поруч вмістилося й ім'я. Вистачає на три короткі пункти; для довшого меню залиш згортання.

Щоб перевірити в Storybook, вибери телефон кнопкою **Viewport** у верхній панелі.

### Контраст

| Пара | Контраст |
| --- | --- |
| \`ink\` на \`canvas\` / \`surface\` | 15,11:1 / 17,08:1 |
| активний \`accent\` на \`canvas\` / \`surface\` | 14,77:1 / 16,69:1 |
| hover: \`accent\` на \`accent-soft\` | 13,11:1 |
| контур фокуса \`accent\` на \`canvas\` / \`surface\` | 14,77:1 / 16,69:1 |
| напис кнопки меню \`ink\` на \`canvas\` | 15,11:1 |

### Токени

\`ink\`, \`accent\`,\`accent-soft\`, \`surface\`, \`line\` (рамка відкритого меню), \`text-body\`, \`text-control\` (кнопка меню), \`rounded-control\`, \`rounded-card\` (відкрите меню). Відступи: \`gap-2\`, \`p-2\`, \`mt-2\`, \`px-1\`, \`px-3\`, \`py-3\`, \`px-4\`, \`px-6\`; іконка \`size-6\`.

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

Без \`activeHref\` компонент бере поточну сторінку з адреси, тому шапка у \`layout.tsx\` підсвічує потрібний пункт сама.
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
      control: { type: "select", labels: { "/work": "Work", "/contact": "Contact" } },
      options: ["/work", "/contact"],
    },
    items: { control: false },
    menuLabel: { control: false },
    ariaLabel: { control: false },
    disabledLabel: { control: false },
  },
  args: { activeHref: "/work" },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
