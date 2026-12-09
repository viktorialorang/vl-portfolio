import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Текстове поле з підписом над ним. Потрібне, щоб людина ввела коротке значення: імʼя, email, телефон чи адресу сторінки.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`label\` | обовʼязковий | підпис, завжди над полем |
| \`type\` | \`text\` | \`text\`, \`email\`, \`tel\` або \`url\`; не діє з \`multiline\` |
| \`multiline\` | \`false\` | багаторядкове поле для повідомлення |
| \`rows\` | \`6\` | висота багаторядкового поля в рядках |
| \`id\` | згенерований | власний id поля для посилань зі зведення помилок; id помилки: \`<id>-error\` |
| \`autoComplete\` | немає | підказка автозаповнення, наприклад \`email\` |
| \`errorPrefix\` | \`Error:\` | візуально прихований префікс перед текстом помилки, його читають екранні читачі |
| \`defaultValue\` | немає | початкове значення |
| \`value\` | немає | значення керованого поля; передавай разом з \`onChange\` |
| \`error\` | \`false\` | показати помилку |
| \`errorText\` | немає | що не так і як виправити; без тексту помилка не показується |
| \`disabled\` | \`false\` | поле недоступне |
| інші атрибути поля | немає | \`name\`, \`required\`, \`placeholder\`, \`onChange\` тощо |

\`value\` з \`onChange\` передаються тільки з клієнтського компонента.

### Варіанти і стани

Варіанти: один рядок (за замовчуванням) і багаторядкове поле (\`multiline\`). Стани однакові:

- default: межа \`ink-muted\`.
- hover: межа \`ink\`.
- focus: одна лінія \`accent\`, товща за звичайну межу, без проміжку. Натисни Tab або клацни в поле.
- заповнене: значення кольору \`ink\`. У Controls впиши щось у \`defaultValue\` або очисти його.
- помилка: межа \`danger\`, під полем іконка й текст кольору \`danger\`. Поле отримує \`aria-invalid\`, а текст зв'язаний із ним через \`aria-describedby\`. Під час фокуса червона межа лишається, а впритул до неї зʼявляється тонка лінія \`accent\`.
- disabled: фон \`accent-soft\`, текст \`ink-muted\`, ввести нічого не можна, Tab пропускає поле. Помилка на вимкненому полі не показується.

### Контраст

| Пара | Контраст |
| --- | --- |
| підпис \`ink\` на \`canvas\` | 15,11:1 |
| значення \`ink\` на \`surface\` | 17,08:1 |
| межа \`ink-muted\` на \`canvas\` / \`surface\` | 6,12:1 / 6,92:1 |
| контур фокуса \`accent\` на \`canvas\` / \`surface\` | 14,77:1 / 16,69:1 |
| помилка \`danger\` на \`canvas\` / \`surface\` | 5,95:1 / 6,72:1 |
| вимкнене: \`ink-muted\` на \`accent-soft\` | 5,44:1 |

Цифри пораховані для фонів \`canvas\` і \`surface\`.

### Токени

\`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, \`accent-soft\`, \`danger\`, \`text-body\` (підпис), \`text-control\` (значення), \`text-caption\` (помилка), \`rounded-control\`. Відступи: \`px-4\`, \`py-3\`, \`gap-2\`; розмір іконки \`size-4\`.

### Коли використовувати

- Для короткого значення в один рядок, а з \`multiline\` для повідомлення.
- Підпис обовʼязковий: підказка всередині поля (\`placeholder\`) його не замінює.

### Коли не використовувати

- Для вибору зі списку, прапорців і паролів.
- Не показуй помилку, поки людина ще не закінчила вводити. Після невдалого надсилання форма має перевести фокус на перше поле з помилкою.
- Вимкнене поле не отримує фокус, а його значення не надсилається з формою.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Email" type="email" name="email" autoComplete="email" required />
<FormField label="Email" type="email" name="email" error errorText="Enter an email like name@example.com." />
<FormField label="Message" name="message" multiline rows={6} id="message" />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: { description: { component: description } },
  },
  argTypes: {
    defaultValue: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
    multiline: { control: "boolean" },
    rows: { control: "number" },
    errorPrefix: { control: "text" },
    label: { control: "text" },
    type: { control: "select", options: ["text", "email", "tel", "url"] },
  },
  args: {
    label: "Email",
    type: "email",
    defaultValue: "",
    error: false,
    errorText: "Enter an email like name@example.com.",
    disabled: false,
    multiline: false,
    rows: 6,
    errorPrefix: "Error:",
  },
  // key: без нього поле не оновиться, коли значення змінюють у Controls.
  render: (args) => <FormField key={args.defaultValue} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Message: Story = {
  args: { label: "Message", multiline: true, errorText: "Write a message before sending." },
};
