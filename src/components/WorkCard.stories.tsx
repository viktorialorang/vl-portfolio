import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/hero-illustration.jpg";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи: обкладинка, назва й короткий опис. Веде на сторінку роботи, клікабельна вся.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`title\` | обовʼязковий | назва роботи |
| \`description\` | обовʼязковий | одне коротке речення |
| \`tags\` | немає | мітки одним рядком над назвою |
| \`cover\` | немає | імпортована картинка або адреса з \`public/\`; без неї показується заглушка |
| \`coverSize\` | \`default\` | \`default\` або \`compact\` (для вузьких карток) |
| \`coverAlt\` | порожній | опис картинки, якщо вона щось додає до назви |
| \`href\` | обовʼязковий | сторінка роботи |
| \`headingLevel\` | \`3\` | рівень заголовка: \`2\` або \`3\` |

### Варіанти і стани

Два розміри обкладинки: \`default\` і \`compact\`. Стани:

- default: фон \`surface\`, рамка \`line\`.
- hover: рамка й назва стають кольору \`accent\`, а картинка обкладинки плавно збільшується в межах своєї рамки. Заглушка без картинки не змінюється. Так само картинка збільшується під час фокуса з клавіатури. Якщо на пристрої ввімкнено зменшення руху, картинка не рухається.
- focus: контур \`accent\` навколо всієї картки. Натисни Tab.

Картка займає всю ширину свого місця. У ряду картки мають однакову висоту.

### Контраст

| Пара | Контраст |
| --- | --- |
| назва \`ink\` на \`surface\` | 17,08:1 |
| назва в hover: \`accent\` на \`surface\` | 16,69:1 |
| опис \`ink-muted\` на \`surface\` | 6,92:1 |
| контур фокуса \`accent\` на \`canvas\` / \`surface\` | 14,77:1 / 16,69:1 |

Рамка \`line\` декоративна: картку впізнають за обкладинкою й назвою.

### Токени

\`surface\`, \`line\`, \`accent\`, \`accent-soft\` (заглушка), \`ink\`, \`ink-muted\`, \`text-caption\` (мітки), \`text-heading\`, \`text-body\`, \`rounded-card\`, \`aspect-cover\`, \`aspect-cover-compact\`. Відступи: \`p-4\`, \`gap-2\`.

### Коли використовувати

- Для переліку робіт, які мають власну сторінку.

### Коли не використовувати

- Для блоку без переходу.
- Не клади всередину кнопки чи інші посилання: вся картка вже є посиланням.
- Опис не має бути довгим: він повністю читається як частина картки.

### Як брати в код

Картинку поклади в \`src/assets/\` та імпортуй. Файли з \`public/\` Storybook не бачить.

\`\`\`tsx
import cover from "@/assets/hero-illustration.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Plan & Travel"
  description="Trip planning for groups: book, vote on stays and discuss in one app."
  cover={cover}
  href="/work/plan-and-travel"
/>
\`\`\`

Картинка в цьому прикладі тимчасова: це ілюстрація з першого екрана, а не обкладинка роботи.
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    docs: { description: { component: description } },
  },
  // Сітка показує картку в ширину однієї колонки з трьох, а на вузькому екрані на всю ширину.
  decorators: [
    (Story) => (
      <div className="grid gap-6 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    tags: { control: "text" },
    coverSize: { control: "select", options: ["default", "compact"] },
    coverAlt: { control: "text" },
    headingLevel: { control: "select", options: [2, 3] },
    cover: { control: "select", options: ["image", "none"], mapping: { image: cover, none: undefined } },
    href: { control: false },
  },
  args: {
    title: "Plan & Travel",
    tags: "UX/UI · Mobile app · Team project",
    coverSize: "default",
    description: "Trip planning for groups: book, vote on stays and discuss in one app.",
    cover,
    coverAlt: "",
    href: "/work/plan-and-travel",
    headingLevel: 3,
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
