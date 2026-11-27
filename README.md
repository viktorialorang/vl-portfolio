# vl-portfolio

Сайт-портфоліо Viktoria Lorang. Next.js (App Router), TypeScript, Tailwind CSS.

План сайту: [План сайту-портфоліо (чернетка).md](<План сайту-портфоліо (чернетка).md>)

## Запуск локально

```bash
npm install
npm run dev
```

Сайт відкриється на http://localhost:3000.

## Storybook

Токени й компоненти дизайн-системи окремо від сайту:

```bash
npm run storybook
```

Відкриється на http://localhost:6006.

На зібраному сайті Storybook доступний за адресою `/storybook`: команда `npm run build` спершу збирає його в `public/storybook`, а потім сам сайт. Ця тека генерується автоматично й не зберігається в Git. Під час `npm run dev` адреса `/storybook` показує останню локальну збірку, а не поточні зміни.
