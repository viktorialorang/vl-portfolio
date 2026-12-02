import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CatYarn } from "./CatYarn";

const description = `
Інтерактивна ілюстрація головного екрана: мальований котик кидає клубок туди, куди натиснув користувач. Поле кидка — увесь видимий екран. Натискання на кнопки, посилання, поля та картки клубок не кидають.

### Параметри

| Параметр | За замовчуванням | Що робить |
| --- | --- | --- |
| \`label\` | англійський текст | назва для екранних читачів |
| \`hint\` | \`Click anywhere to throw the yarn\` | підказка під котиком |
| \`className\` | порожньо | лише розташування в макеті |

### Варіанти і стани

Варіант один. Стани:

- спокій: клубок біля лапи, очі стежать за мишкою.
- прицілювання: коли котика видно, мишка в будь-якому вільному місці екрана показує пунктир польоту.
- кидок: лапа махає, клубок летить через вказану точку, відскакує й котиться. Потім повертається до кота.
- новий натиск під час руху: клубок швидко повертається й летить у нове місце.
- дотик на телефоні: торкання кидає клубок, пунктиру немає.
- клавіатура: Tab показує контур, Enter або пробіл кидає у випадкове місце.
- зменшення руху: клубок одразу опиняється на новому місці, без польоту.

### Токени

\`accent-soft\`, \`surface\`, \`ink\`, \`ink-muted\`, \`highlight\`, \`accent\` (контур фокусу), \`text-caption\`, \`rounded-media\`, \`aspect-portrait\`. Відступи: \`bottom-3\`, \`px-4\`.

### Коли використовувати

- Один раз, на головному екрані.

### Коли не використовувати

- Як кнопку для дії: там \`Button\`.
- Усередині посилання чи іншої кнопки.

### Як брати в код

\`\`\`tsx
import { CatYarn } from "@/components/CatYarn";

<CatYarn />
\`\`\`
`;

const meta = {
  title: "Components/CatYarn",
  component: CatYarn,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    className: { control: false },
  },
  args: {
    label: "A cat with a ball of yarn. Press to throw the ball.",
    hint: "Click anywhere to throw the yarn",
  },
  // Ширина як у колонці головного екрана.
  render: (args) => (
    <div className="grid w-content max-w-full grid-cols-16">
      <div className="col-span-16 md:col-span-5">
        <CatYarn {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof CatYarn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
