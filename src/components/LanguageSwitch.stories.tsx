import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitch } from "./LanguageSwitch";

const description = `
Перемикач мов EN | SV у шапці сайту.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`current\` | \`en\` | мова поточної сторінки |
| \`enHref\` | \`/\` | адреса англійської версії |
| \`svHref\` | немає | адреса шведської версії; без неї SV не натискається |

### Варіанти і стани

- поточна мова: фон \`accent\`, напис \`surface\`.
- інша мова з адресою: напис \`ink-muted\`; hover робить його \`ink\`; focus показує контур \`accent\`.
- інша мова без адреси: не натискається й не отримує фокус. Екранний читач чує, що версія зʼявиться пізніше.

### Контраст

| Пара | Контраст |
| --- | --- |
| \`surface\` на \`accent\` | 16,69:1 |
| \`ink-muted\` на \`accent-soft\` | 5,44:1 |

### Токени

\`accent\`, \`accent-soft\`, \`surface\`, \`ink\`, \`ink-muted\`, \`text-body\`, \`rounded-pill\`. Відступи: \`p-1\`, \`gap-1\`, \`px-3\`, \`py-1\`.

### Коли використовувати

- Один раз у шапці сайту, поруч із \`Navigation\`.

### Коли не використовувати

- Для будь-яких інших перемикань.
- Не передавай \`svHref\`, доки шведської сторінки не існує.

### Як брати в код

\`\`\`tsx
import { LanguageSwitch } from "@/components/LanguageSwitch";

<LanguageSwitch current="en" />
\`\`\`
`;

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    nextjs: { appDirectory: true },
    docs: { description: { component: description } },
  },
  argTypes: {
    current: { control: "select", options: ["en", "sv"] },
    svHref: { control: "select", options: ["none", "/sv"], mapping: { none: undefined, "/sv": "/sv" } },
    enHref: { control: false },
  },
  args: { current: "en", enHref: "/" },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
