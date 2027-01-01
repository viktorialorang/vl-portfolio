# Сторінка «Про мене» — Viktoria Lorang

**Адреса:** `/about`. **Файли:** `src/app/(site)/about/page.tsx` (збирає сторінку) і шість секцій у `src/components/sections/` (`AboutIntro`, `AboutJourney`, `AboutAi`, `AboutTools`, `AboutBeyond`, `AboutCta`).  
**Оновлено:** 15 грудня 2026: сторінку зібрано за фреймами Figma [233:657](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=233-657) (десктоп 1440), [243:687](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=243-687) (планшет 768) і [243:774](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=243-774) (мобільний 375).  
**Призначення:** за хвилину розповісти, хто я, як я прийшла в UX/UI і чим займаюся поза екраном, і привести до контакту.

Шапка й футер стоять у `src/app/(site)/layout.tsx` і описані в [layout.md](layout.md), на цій сторінці їх немає. Тексти наведено англійською й дослівно з фреймів. Значення токенів задані тільки в `@theme` у `src/app/globals.css`. Якщо Figma або старий план суперечать цьому документу, діє документ.

## 1. Секції

Усі `id` стоять на елементі `<section>` у коді. Заголовок секції має власний `id`, на нього посилається `aria-labelledby`.

| № | Назва | `id` секції | `id` заголовка | Рівень | Компонент | Компоненти системи |
|---|---|---|---|---|---|---|
| 1 | Introduction | `about-intro` | `about-page-title` | H1 | `AboutIntro` | немає (`next/image`) |
| 2 | Professional journey | `about-journey` | `about-journey-title` | H2 | `AboutJourney` | немає |
| 3 | AI-assisted design | `about-ai` | `about-ai-title` | H2 | `AboutAi` | немає |
| 4 | Tools | `about-tools` | `about-tools-title` | H2 | `AboutTools` | немає |
| 5 | Beyond design | `about-beyond` | `about-beyond-title` | H2 | `AboutBeyond` | немає (зірочка `Sparkle` з `src/app/_components/`) |
| 6 | Contact CTA | `about-cta` | `about-cta-title` | H2 | `AboutCta` | `Button` |

Один H1 на сторінці. Назви секцій у таблиці збігаються з назвами шарів у Figma. Секція «About me» на головній має `id="about"` і заголовок `about-title`; це інший блок, його описує [homepage.md](homepage.md), тому `id` з префіксом `about-` із ним не перетинаються.

## 2. Спільні правила розкладки

| Ширина | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Бічні поля | 24 px | 48 px | 64 px | 64 px |
| Відстань між секціями (`main`) | 32 px (`gap-8`) | 48 px (`gap-12`) | 48 px | 48 px |
| Верхній відступ першої секції | 32 px (`pt-8`) | 48 px (`pt-12`) | 64 px (`pt-16`) | 64 px |
| Відступ від останньої секції до футера (`mb-*` на `main`) | 32 px (`mb-8`) | 48 px (`mb-12`) | 48 px | 48 px |
| Лінія зверху секції 2–6 й відступ під нею | `pt-6` (24 px) | `pt-6` | `pt-8` (32 px) | `pt-8` |

- Ширина контенту до 1152 px (`max-w-content`).
- Відстань між секціями тут **не** `gap-section` (96 px): у фреймах вона 36 px на 375 і 48 px від 768, тому взято найближчі кроки 32 і 48 px. Рішення стосується лише цієї сторінки.
- Відступ до футера на цій сторінці 32 px на 375 і 48 px від 768 (у фреймах 40 і 48); на інших сторінках 96 px (`mb-section` на `main`).
- Секції 2–6 відкриваються тонкою лінією `border-line`; секція 1 лінії не має.

**Стилі тексту** (токени)

| Елемент | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Мітка «About me» | `text-body` | `text-body` | `text-body` | `text-body` |
| H1 | `text-title-sm` | `text-display-sm` | `text-title` | `text-title-lg` |
| Перший абзац вступу | `text-lead` | `text-lead` | `text-lead` | `text-lead` |
| Другий абзац вступу | `text-copy` | `text-copy` | `text-lead` | `text-lead` |
| H2 секцій 2–4 | `text-title-xs` | `text-title-xs-md` | `text-title` | `text-title` |
| H2 секції 6 | `text-title-xs` | `text-title-sm` | `text-title` | `text-title` |
| H2 секції 5 | `text-title-xs` | `text-title-xs-md` | `text-title-md` | `text-title-md` |
| Назва етапу (H3) | `text-lead` `font-semibold` | те саме | те саме | те саме |
| Опис етапу | `text-copy` | `text-copy` | `text-copy` | `text-copy` |
| Абзаци AI, список, текст заклику | `text-copy` | `text-copy` | `text-lead` | `text-lead` |
| Картка: мітка, назва, опис | `text-caption`, `text-section`, `text-copy` | те саме | `text-caption`, `text-title-sm`, `text-copy` | те саме |

Кольори: `ink` для заголовків, `ink-muted` для мітки й абзаців, `highlight` для слів-акцентів (великий текст), `accent-soft` для фону картки, `line` для ліній.

## 3. Опис секцій

### 1. Introduction — `about-intro`

**Зміст:** мітка **About me**; H1 **I start with what people need, then design what they see.** («see» кольором `highlight`); портрет `src/assets/portrait.webp`, alt **Viktoria Lorang**.

Hi, I’m Viktoria, based in Karlstad, Sweden. I design websites and apps that help people find what they need and get things done.

I enjoy finding out where people get stuck and why. I turn those insights into user flows, wireframes, prototypes and clear, consistent interfaces.

- **375:** одна колонка: мітка, H1, портрет (4/5 ширини, ліворуч), два абзаци. Проміжки `gap-6`. Порядок змінюють класи `order-*` (`contents` на колонці тексту).
- **768:** портрет ліворуч (1/3 ширини), праворуч колонка: мітка, H1, абзаци (`gap-4`), зверху вирівняні з портретом; проміжок між колонками `gap-6`.
- **1024:** портрет 5/12, текст праворуч по центру портрета, проміжок `gap-16`. Мітка стоїть над лівим верхнім кутом портрета, на одному рівні з його верхом (абсолютно, `lg:absolute lg:top-0 lg:left-0`).
- **1440:** як на 1024, H1 `text-title-lg`.

Фото те саме, що в About me на головній; у фреймі десктопу старіше обрізання, тут повне.

### 2. Professional journey — `about-journey`

**Зміст:** H2 **A little about my journey.** (друга частина «my journey.» кольором `highlight`, окремим рядком); три етапи, кожен із H3 і абзацом:

1. **From IT to visual communication** — After studying IT, I spent over eight years in graphic design. I learned how to communicate through visuals, structure information and lead a design team.
2. **From visuals to real people** — At IKEA, designing kitchens taught me to listen, ask better questions and find solutions within real constraints — from budget to everyday routines.
3. **Bringing it all together in UX/UI** — My UX/UI education connected these experiences. I learned to research user needs, structure digital journeys and turn ideas into interactive prototypes.

Між етапами тонка лінія `border-line` (перший етап без лінії).

- **375:** одна колонка: заголовок, етапи; проміжки `gap-6`, між етапами `gap-4` і `pt-6` під лінією.
- **768:** заголовок ліворуч (1/3), етапи праворуч (`gap-6` між колонками). «A little about» на цій ширині переноситься, бо H2 має 36 px (у фреймі 34 px).
- **1024 і 1440:** заголовок 5/12, етапи праворуч; між колонками `gap-8`; між етапами `gap-8`, відступ під лінією `pt-3`.

### 3. AI-assisted design — `about-ai`

**Зміст:** H2 **Exploring design with AI.** («AI» кольором `highlight`, «with AI.» окремим рядком).

I use AI tools to explore ideas, compare approaches and turn design concepts into working prototypes. AI supports my process, but user needs and my own design decisions guide the result.

For this portfolio, I’m exploring AI-assisted development to connect Figma designs with a live website.

- **375:** одна колонка, абзаци `gap-4`.
- **768:** заголовок ліворуч (1/3), абзаци праворуч.
- **1024 і 1440:** заголовок 5/12, абзаци праворуч, `gap-6`.

### 4. Tools — `about-tools`

Блоку немає у фреймах Figma: розкладка повторює секції 2 і 3.

**Зміст:** H2 **Tools I work with.** («work with.» кольором `highlight`, окремим рядком); список, у кожному рядку H3 і короткий опис:

- **Figma** — Wireframes, interfaces, components and prototypes.
- **Adobe Illustrator** — Vector graphics and illustrations.
- **Adobe Photoshop** — Photo editing and image preparation.
- **Claude** — AI-assisted development, from Figma designs to a live website.

Між рядками тонка лінія `RevealLine` (перший рядок без лінії).

- **375:** одна колонка: заголовок, список; `gap-6`, між рядками `gap-4` і `pt-4` під лінією.
- **768:** заголовок ліворуч (1/3), список праворуч.
- **1024 і 1440:** заголовок 5/12, список праворуч, між колонками `gap-8`.

### 5. Beyond design — `about-beyond`

**Зміст:** H2 **Away from the screen.** («screen» кольором `highlight`); **A few things about me:** і список:

- I enjoy discovering new places and planning trips.
- I’m always exploring new design tools.
- I speak Ukrainian, Swedish, Russian and English.

Картка: мітка **Currently exploring**; H3 **A small idea from work** («idea» кольором `highlight`); **I’m exploring a PDF editor that could help kitchen designers annotate and combine drawings more easily.** У куті картки зірочка `Sparkle`.

Картка: `bg-accent-soft`, `rounded-card`, не клікабельна.

- **375:** одна колонка: заголовок, текст і список, під ними картка. Картка `p-6`, `gap-3`, зірочка `size-6`.
- **768:** текст і список ліворуч (5/12), картка праворуч (`gap-6` між колонками).
- **1024 і 1440:** колонки 5/12 і решта, `gap-16`; картка `p-8`, `gap-6`, зірочка `size-8` у куті (`top-8 right-8`).

### 6. Contact CTA — `about-cta`

**Зміст:** H2 **Let’s create something meaningful.** («meaningful» кольором `highlight`).  
**I’m open to UX/UI, product and web design opportunities in Karlstad and beyond. Whether you’re hiring or have a project in mind, I’d love to hear from you.**  
Кнопка **Get in touch** (`Button`, `primary`) → `/contact`.

- **375:** одна колонка: заголовок, текст, кнопка під ними (`gap-6`).
- **768:** текст ліворуч, кнопка праворуч, по центру по вертикалі; кнопка не стискається (`shrink-0`).
- **1024 і 1440:** те саме, `gap-16`.

## 4. Стан реалізації

**Зроблено:** п'ять секцій за фреймами на чотирьох ширинах і шоста, Tools. Перевірено в превʼю на 375, 768, 1024 і 1440 px: горизонтального скролу немає, один H1; кнопка Get in touch веде на `/contact`.

**Розбіжності з фреймами** (через токени проєкту)
- H2 на 375 мають 30 px (токен `text-title-xs`), на 768 34 px (`text-title-xs-md`), як у фреймах; CTA на 375 у фреймі 32 px (у нас 30), на 768 36 px (`title-sm`). Назви етапів 19 px (у фреймі 19–20), але з висотою рядка 1,5 замість 1,25 (токена висоти рядка немає), тому кожна на 5 px вища. Десктопні абзаци 19 px (у фреймі 17–21).
- Відстань між секціями 32 і 48 px (у фреймі 36 і 48), над футером 32 і 48 px (у фреймі 40 і 48); 40 px у наборі відступів немає. На 375 px сторінка трохи вища за фрейм через проміжки 24 px замість 20 (20 у наборі немає) і трохи більші абзаци вступу.
- Картка має радіус `rounded-card` (20 px), у фреймі 12 px.
- Шапка в макетах має перемикач EN | SV. Його прибрано до шведської версії (див. [layout.md](layout.md)).

**Прибрано порівняно з попередньою версією сторінки:** кнопку Download CV (у фреймах її немає, CV не публікується), старі секції «From graphic design to UX/UI» і «What I’m looking for».

## 5. Відкриті питання

- H1 сторінки збігається з H2 в About me на головній. Якщо потрібні різні заголовки, один із них треба змінити.
- Блок «Як я працюю» (4–5 кроків) не додано: чекає на відповідь на питання 16 в плані сайту. У `page.tsx` лишився коментар.
- Behance і CV на сторінці немає; у футері Behance неактивний.

## 6. Посилання

- Спільне для всіх сторінок: [layout.md](layout.md).
- Головна: [homepage.md](homepage.md). Контакти: [contact.md](contact.md).
- План сайту: [План сайту-портфоліо (чернетка).md](<../План сайту-портфоліо (чернетка).md>).
