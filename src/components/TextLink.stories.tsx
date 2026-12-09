import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const description = `
Текстове посилання зі стрілкою. Веде до повного переліку, наприклад від заголовка секції.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`children\` | обовʼязковий | напис; стрілка додається сама |
| \`href\` | обовʼязковий | куди веде |

### Варіанти і стани

Варіант один. Стани:

- default: напис \`accent\`.
- hover: напис підкреслюється.
- focus: контур \`accent\` з проміжком. Натисни Tab.

Поля зверху й знизу роблять ділянку натискання достатньо великою.

### Контраст

| Пара | Контраст |
| --- | --- |
| \`accent\` на \`canvas\` / \`surface\` (напис і контур) | 14,77:1 / 16,69:1 |

### Токени

\`accent\`, \`text-control\`, \`rounded-control\`. Відступи: \`py-3\`, \`gap-2\`.

### Коли використовувати

- Для переходу «усі роботи» біля заголовка секції.

### Коли не використовувати

- Для головної дії: там \`Button\`.
- Для посилань усередині речення та пунктів меню.

### Як брати в код

\`\`\`tsx
import { TextLink } from "@/components/TextLink";

<TextLink href="/work">All work</TextLink>
\`\`\`
`;

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    nextjs: { appDirectory: true },
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: "text" },
    href: { control: false },
  },
  args: { children: "All work", href: "/work" },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
