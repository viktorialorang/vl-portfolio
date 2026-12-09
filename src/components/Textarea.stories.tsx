import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "./Textarea";

const description = `
Багаторядкове поле з підписом над ним. Потрібне, щоб людина написала довше повідомлення: у формі контакту, у відгуку. Виглядає так само, як \`FormField\`.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`label\` | обовʼязковий | підпис, завжди над полем |
| \`rows\` | \`6\` | висота поля в рядках |
| \`defaultValue\` | немає | початкове значення |
| \`value\` | немає | значення керованого поля; передавай разом з \`onChange\` |
| \`error\` | \`false\` | показати помилку |
| \`errorText\` | немає | що не так і як виправити; без тексту помилка не показується |
| \`disabled\` | \`false\` | поле недоступне |
| інші атрибути поля | немає | \`name\`, \`required\`, \`placeholder\`, \`maxLength\`, \`onChange\` тощо |

\`value\` з \`onChange\` передаються тільки з клієнтського компонента.

### Варіанти і стани

Варіант один. Стани такі самі, як у \`FormField\`:

- default: межа \`ink-muted\`.
- hover: межа \`ink\`.
- focus: одна лінія \`accent\` впритул до поля, без проміжку.
- помилка: межа \`danger\`, під полем іконка й текст кольору \`danger\`. Поле отримує \`aria-invalid\`, а текст зв'язаний із ним через \`aria-describedby\`.
- disabled: фон \`accent-soft\`, текст \`ink-muted\`, ввести нічого не можна.

Висоту можна змінити, потягнувши за правий нижній кут (лише вертикально).

### Контраст

Ті самі кольори, що в \`FormField\`: текст \`ink\` на \`surface\` 17,08:1, межа \`ink-muted\` 6,92:1, контур фокуса \`accent\` 16,69:1, помилка \`danger\` 6,72:1.

### Токени

\`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, \`accent-soft\`, \`danger\`, \`text-body\` (підпис), \`text-control\` (значення), \`text-caption\` (помилка), \`rounded-control\`. Відступи: \`px-4\`, \`py-3\`, \`gap-2\`.

### Коли використовувати

- Для довгого тексту: повідомлення, коментар.
- Підпис обовʼязковий: підказка всередині поля (\`placeholder\`) його не замінює.

### Коли не використовувати

- Для короткого значення в один рядок: там \`FormField\`.
- Не показуй помилку, поки людина ще не закінчила вводити.

### Як брати в код

\`\`\`tsx
import { Textarea } from "@/components/Textarea";

<Textarea label="Message" name="message" required />
\`\`\`
`;

const meta = {
  title: "Components/Textarea",
  component: Textarea,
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
    label: { control: "text" },
    rows: { control: "number" },
  },
  args: {
    label: "Message",
    defaultValue: "",
    rows: 6,
    error: false,
    errorText: "Write a message so I know how to help.",
    disabled: false,
  },
  // key: без нього поле не оновиться, коли значення змінюють у Controls.
  render: (args) => <Textarea key={args.defaultValue} {...args} />,
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
