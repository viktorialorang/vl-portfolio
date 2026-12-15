import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ConnectingDots } from "./ConnectingDots";

const description = `
Декоративна ілюстрація головного екрана «Connecting the dots»: сітка дрібних точок. У спокої біля центра точки трохи зсуваються до нього, стають кольору \`highlight\`, перетворюються на дрібні прозорі зірочки й сполучаються з ним тонкими лініями; сам центр позначає більша фірмова зірочка. Коли мишка наближається до малюнка, центр плавно йде за нею. Для екранних читачів малюнок прихований, це не кнопка.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`className\` | порожньо | лише розташування й розмір у макеті (ширина малюнка) |

Висоту малюнок рахує сам, за пропорцією макета.

### Варіанти і стани

Варіант один. Стани:

- спокій: центр стоїть там, де в макеті; сітка з активним скупченням точок.
- мишка поруч (від клітинки за межами малюнка): центр плавно йде за мишкою.
- мишка пішла: центр повертається у спокій.
- дотик на телефоні: центр іде за пальцем, після відпускання повертається.
- зменшення руху: центр не рухається, показано стан спокою.

### Токени

\`ink-muted\` (точки в спокої, з прозорістю), \`highlight\` (активні точки, лінії й центр). Значення беруться з токенів під час малювання.

### Коли використовувати

- Один раз, на головному екрані, поруч із заголовком.

### Коли не використовувати

- Як кнопку чи посилання.
- Як єдиний спосіб передати інформацію: це лише прикраса.

### Як брати в код

\`\`\`tsx
import { ConnectingDots } from "@/components/ConnectingDots";

<ConnectingDots className="w-full" />
\`\`\`
`;

const meta = {
  title: "Components/ConnectingDots",
  component: ConnectingDots,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: description } },
  },
  argTypes: {
    className: { control: false },
  },
  // Ширина як у правій колонці головного екрана.
  render: (args) => (
    <div className="w-content max-w-full">
      <div className="ml-auto w-5/12">
        <ConnectingDots {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof ConnectingDots>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
