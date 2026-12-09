import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WireToUi } from "./WireToUi";

const description = `
Анімація для головного екрана: каркас (wireframe) екрана стає готовим інтерфейсом, курсор натискає кнопку, зʼявляється підтвердження. Показує підхід «від структури до рішення». Це декоративна картинка: екранні читачі її пропускають.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`className\` | немає | лише розташування й розмір у макеті |

### Рух

- Один цикл триває 8 секунд і повторюється: каркас, заливка, курсор, натискання, підтвердження.
- За вимкненого руху в системі (\`prefers-reduced-motion\`) показується готовий екран без анімації.
- Класи руху \`wire-to-ui-*\` лежать у \`globals.css\`.

### Токени

Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent\`, \`accent-soft\`, \`highlight\`. Розмір задавай через \`className\` (наприклад, \`w-full\`): висота береться з пропорцій картинки.

### Коли використовувати

- Один раз на головному екрані, замість ілюстрації чи фото.

### Коли не використовувати

- Як кнопку чи інтерактивний елемент: вона лише показує.

### Як брати в код

\`\`\`tsx
import { WireToUi } from "@/components/WireToUi";

<WireToUi className="h-auto w-full" />
\`\`\`
`;

const meta = {
  title: "Components/WireToUi",
  component: WireToUi,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: { description: { component: description } },
  },
  argTypes: {
    className: { control: false },
  },
  args: { className: "h-auto w-full" },
  render: (args) => (
    <div className="w-full">
      <WireToUi {...args} />
    </div>
  ),
} satisfies Meta<typeof WireToUi>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
