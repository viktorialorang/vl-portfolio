import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для дій на сайті. З адресою \`href\` це посилання, яке виглядає як кнопка.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`children\` | обовʼязковий | напис |
| \`variant\` | \`primary\` | \`primary\` або \`secondary\` |
| \`size\` | \`md\` | \`md\` (звичайний) або \`lg\` (великий) |
| \`disabled\` | \`false\` | дія недоступна |
| \`disabledReason\` | немає | пояснення під вимкненою кнопкою; передавай разом із \`disabled\` |
| \`arrow\` | \`false\` | стрілка після напису; екранні читачі її пропускають |
| \`href\` | немає | з ним це посилання, без нього кнопка |
| \`download\` | \`false\` | завантажує файл за \`href\` |
| \`type\` | \`button\` | \`button\` або \`submit\`, лише без \`href\` |
| \`onClick\` | немає | обробник натискання; передається тільки з клієнтського компонента |

### Варіанти і стани

- \`primary\`: на кольорі \`accent\`, напис \`surface\`.
- \`secondary\`: без заливки, межа \`ink-muted\`, напис \`accent\`.
- \`text\`: без заливки й межі, напис \`ink\`.
- default: звичайний вигляд.
- hover (лише з мишкою): кнопка піднімається на 1 px; \`primary\` стає трохи темнішою (\`accent-hover\`), \`secondary\` отримує фон \`accent-soft\` і межу \`accent\`, \`text\` — фон \`accent-soft\`.
- focus: контур \`accent\` з проміжком навколо кнопки плавно наростає, лише для клавіатури. Натисни Tab.
- active (натискання мишкою, пальцем або пробілом): кнопка стискається до 97 % і приглушується; \`secondary\` та \`text\` отримують фон \`accent-soft\`, тож відгук є й на телефоні.
- disabled: приглушений вигляд і \`aria-disabled\`. Кнопка лишається у фокусі, але не піднімається й не реагує на натискання. Пояснення під нею зв'язане з кнопкою через \`aria-describedby\`. Вимкнене посилання показується як вимкнена кнопка.

Переходи між станами тривають 200 мс. За зменшення руху кнопка не піднімається й не стискається: лишаються кольори та приглушення.

### Контраст

| Пара | Контраст |
| --- | --- |
| \`surface\` на \`accent\` (напис \`primary\`) | 16,69:1 |
| \`surface\` на \`accent-hover\` (\`primary\`, hover) | 21,00:1 |
| \`accent\` на \`canvas\` / \`surface\` (напис \`secondary\`) | 14,77:1 / 16,69:1 |
| \`accent\` на \`accent-soft\` (\`secondary\`, hover) | 13,11:1 |
| межа \`ink-muted\` на \`canvas\` / \`surface\` | 6,12:1 / 6,92:1 |
| контур фокусу \`accent\` на \`canvas\` / \`surface\` | 14,77:1 / 16,69:1 |

Цифри пораховані для фонів \`canvas\` і \`surface\`. На інших фонах контраст перевіряй окремо.

### Токени

\`accent\`, \`accent-hover\`, \`accent-soft\`, \`surface\`, \`ink-muted\`, \`line\` (межа вимкненої \`secondary\`), \`text-control\`, \`text-caption\` (пояснення), \`rounded-control\`. Відступи: \`px-6\` і \`py-3\` для \`md\`, \`px-8\` і \`py-4\` для \`lg\`, \`gap-2\`.

### Коли використовувати

- \`primary\`: одна головна дія в блоці, наприклад «View my work».
- \`secondary\`: другорядна дія поруч із головною, наприклад «Download CV».
- \`text\`: без заливки й межі, напис \`ink\`; для тихої другої дії, наприклад «Get in touch» на головному екрані.

### Коли не використовувати

- Для пунктів меню, перемикача мов і посилань усередині тексту.
- Не став дві кнопки \`primary\` поруч.
- Не вимикай кнопку без \`disabledReason\`.
- У формі вимкнена кнопка не замінює перевірку полів: форма сама має не приймати неповні дані.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="/work" arrow>View my work</Button>
<Button variant="secondary" href="/cv.pdf" download>Download CV</Button>
<Button size="lg" type="submit" disabled disabledReason="Fill in your email to send the message.">
  Send message
</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "text"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    arrow: { control: "boolean" },
    children: { control: "text" },
    // Без перемикачів: перехід за посиланням прибрав би історію з екрана.
    href: { control: false },
    download: { control: false },
    type: { control: false },
    onClick: { control: false },
  },
  args: {
    children: "View my work",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "This action is not available yet.",
    arrow: true,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
