@AGENTS.md

# vl-portfolio

Сайт-портфоліо Viktoria Lorang.

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- GSAP (анімації)

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення задані тільки в блоці `@theme` у `src/app/globals.css`. Тут лише назви й призначення. Стандартні кольори, розміри тексту, відступи, радіуси, пропорції та ширини Tailwind вимкнені.

**Кольори** (`bg-*`, `text-*`, `border-*`):

- `canvas`: фон сторінки.
- `surface`: картки й поля; також світлий текст на `accent` (`text-surface`).
- `line`: декоративні лінії й рамки карток. Не для меж полів і кнопок без заливки: там `ink-muted`.
- `accent`: кнопки, посилання, мітки, активні елементи.
- `accent-hover`: наведення на елементи із заливкою `accent`. Тільки для цього.
- `accent-soft`: світлий фон (перемикач мов).
- `highlight`: кораловий, тільки для великого тексту (від 24 px жирного): заголовки секцій і слово-акцент.
- `ink`: основний текст.
- `ink-muted`: приглушений текст.
- `danger`: текст помилки й межа поля з помилкою; завжди разом із текстом, не лише кольором.

**Шрифти** (`src/app/fonts.ts`):

- `font-sans` (Geist): увесь інтерфейс.

**Жирності:** `font-normal`, `font-medium`, `font-semibold`; `font-bold` лише для привітання «Hi, I'm Viktoria.» на головному екрані. Інші вимкнені.

**Переходи:** `transition-colors` та `transition-transform` беруть тривалість і криву з `--default-transition-duration` та `--default-transition-timing-function`.

**Стилі тексту** (задають розмір, висоту рядка, жирність і трекінг):

- `text-caption`: мітки в картках.
- `text-body`: основний текст і описи; меню, надзаголовок і перемикач мов із `font-medium` (активна мова `font-semibold`).
- `text-control`: кнопки й посилання зі стрілкою.
- `text-lead`: підзаголовок.
- `text-heading`: назви в картках. Лого в шапці й підвалі: текст «Viktoria Lorang» з `text-heading`, як у макеті. У шапці після імені анімована зірочка (`src/app/_components/Sparkle.tsx`).
- `text-section`: заголовки секцій.
- `text-display`: заголовки. Головний заголовок за макетом: `text-display-sm md:text-display-md lg:text-display xl:text-display-lg`.
- `text-copy`: абзаци секцій головної (16 px).
- Привітання: `text-greeting-sm md:text-greeting-md lg:text-greeting xl:text-greeting-lg`.
- Підзаголовок головного екрана: `text-subtitle-sm md:text-lead lg:text-subtitle xl:text-subtitle-lg`.
- Заголовки секцій головної: `text-title-sm md:text-title-md lg:text-title xl:text-title-lg`.
- Заголовки секцій сторінки «Про мене»: `text-title-xs md:text-title-xs-md lg:text-title` (`text-title-xs`: 30 px для телефона, `text-title-xs-md`: 34 px для планшета, за фреймами Figma; обидва з трекінгом −0,03 em).

**Відступи:** тільки 4, 8, 12, 16, 24, 32, 48, 64 px, тобто числа 1, 2, 3, 4, 6, 8, 12, 16 (`p-4`, `gap-6`). Ще є 0.

**Ширина:** `max-w-content` (1152 px) для контенту сторінки; центрується через `mx-auto`.

**Розкладка** (токени лише для розкладки сторінок, не для компонентів): `max-w-content` (ширина контенту, 1152 px) і `gap-section` (відстань між секціями, 96 px, `--spacing-section`). Ширину контенту й відстань між секціями задавай тільки ними; бічні поля на вузьких екранах беруться з п'яти кроків відступів.

**Радіуси:** `rounded-control` (кнопки, поля), `rounded-card` (картки), `rounded-media` (ілюстрація), `rounded-pill` (перемикач мов).

**Пропорції:** `aspect-portrait` (ілюстрація), `aspect-cover` (16:10, обкладинка картки роботи й сторінки кейсу, UX/UI і графічного дизайну; готуй обкладинки саме під 16:10), `aspect-cover-compact` (для вузьких карток, по чотири в ряд; зараз на сайті не використовується).

## Компоненти

Компоненти лежать у `src/components/`. Перед тим як створювати новий, перевір, чи немає готового тут. Повний опис кожного є на сторінці Docs у Storybook і в його файлі історії.

### Button

`src/components/Button.tsx`, у Storybook `Components/Button`.

- Для дій: головна й другорядна кнопка. Не для меню, перемикача мов чи посилань у тексті.
- `variant`: `primary` (за замовчуванням, одна головна дія в блоці) `secondary` (без заливки, з межею) або `text` (без заливки й межі, наприклад «Get in touch» на головному екрані).
- `size`: `md` (за замовчуванням) або `lg`.
- `disabled`: через `aria-disabled`, кнопка лишається у фокусі. Завжди передавай разом із `disabledReason` (пояснення під кнопкою). У формі це не замінює перевірку полів.
- `arrow`: стрілка після напису, за замовчуванням вимкнена.
- `fullWidthMobile`: на телефоні кнопка на всю ширину.
- `href`: робить із кнопки посилання; `download` завантажує файл. `type` (`button` або `submit`) діє без `href`.
- `onClick`: передається тільки з клієнтського компонента.

```tsx
import { Button } from "@/components/Button";

<Button href="/work" arrow>View my work</Button>
<Button variant="secondary" href="/cv.pdf" download>Download CV</Button>
```

### FormField

`src/components/FormField.tsx`, у Storybook `Components/FormField`.

- Текстове поле з підписом над ним: один рядок або, з `multiline`, багаторядкове (повідомлення; `rows`, за замовчуванням 6). Не для списків, прапорців і паролів.
- `label`: обовʼязковий. `placeholder` його не замінює.
- `type`: `text` (за замовчуванням), `email`, `tel` або `url`.
- `error` разом з `errorText` (що не так і як виправити). Без тексту помилка не показується. Перед текстом стоїть візуально прихований `errorPrefix` (за замовчуванням «Error:»; у шведській версії передай переклад).
- `id`: власний id для посилань зі зведення помилок; без нього генерується. `autoComplete` передається як звичайний атрибут.
- `disabled`: поле не отримує фокус і не надсилається з формою; помилка на ньому не показується.
- Приймає звичайні атрибути поля (`name`, `required`, `autoComplete`, `defaultValue` тощо). `value` з `onChange` передаються тільки з клієнтського компонента.
- Фокус: одна лінія `accent` впритул до поля, без проміжку.

```tsx
import { FormField } from "@/components/FormField";

<FormField label="Email" type="email" name="email" autoComplete="email" required />
```

### Navigation

`src/components/Navigation.tsx`, у Storybook `Components/Navigation`.

- Пункти головного меню в шапці. Логотип і перемикач мов не входять: шапка ставить їх поруч.
- `activeHref`: адреса поточної сторінки. Без нього компонент бере її з адреси (`usePathname`), тож пункт поточної сторінки підсвічується сам.
- `items`: за замовчуванням Work (`/work`), About (`/about`), Contact (`/contact`): окремі сторінки. Головна відкривається через лого в шапці.
- Пункт із `disabled: true` видно, але він нікуди не веде; пояснення бере з `disabledLabel`.
- `menuLabel` і `ariaLabel`: напис кнопки меню та назва для екранних читачів; у шведській версії передай переклад.
- Нижче точки `md` меню за замовчуванням згортається в кнопку, відкривається під шапкою, зсуваючи вміст вниз, і закривається клавішею Escape.
- `collapsible={false}`: меню не згортається, пункти завжди в один ряд (на вузькому екрані тісніше, `px-1`). Шапка сайту його зараз не використовує: на телефоні там кнопка меню.

```tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="/work" />
```

### WorkCard

`src/components/WorkCard.tsx`, у Storybook `Components/WorkCard`.

- Картка роботи, що веде на її сторінку: обкладинка (`aspect-cover`), назва, короткий опис. Клікабельна вся, тому всередину не клади інші посилання чи кнопки.
- Обовʼязкові: `title`, `description`, `href`.
- `tags`: мітки одним рядком над назвою.
- `cover`: картинка з `src/assets/`, імпортована в код, або адреса з `public/` (обкладинки кейсів Keystatic). Без неї показується заглушка `accent-soft`.
- Картка при наведенні піднімається на 4 px, при натисканні трохи стискається; кнопки й поля форми теж мають стани наведення, фокуса й натискання (переходи 200 мс, лише CSS). Рух — тільки `motion-safe:`.
- При наведенні та фокусі картинка обкладинки плавно збільшується (не за увімкненого зменшення руху). Це вже є в компоненті, окремо не додавай.
- `coverSize`: `default` (`aspect-cover`) або `compact` (`aspect-cover-compact`, вузькі картки). На головній обидва ряди мають по три картки з `default`.
- `coverAlt`: за замовчуванням порожній; заповнюй, якщо картинка щось додає до назви.
- `headingLevel`: `3` (за замовчуванням) або `2`, залежно від місця на сторінці.
- Картки на головній і на `/work` беруть назву, опис, мітки й обкладинку з кейсів Keystatic (`src/app/_components/CaseGrid.tsx`). Зараз обкладинок немає: усі картки показують заглушки. `src/assets/hero-illustration.jpg` — колишня ілюстрація головного екрана; тепер потрібна лише для прикладу в історії картки.

```tsx
import cover from "@/assets/hero-illustration.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard title="Plan & Travel" description="Trip planning for groups." cover={cover} href="/work/plan-and-travel" />
```

### TextLink

`src/components/TextLink.tsx`, у Storybook `Components/TextLink`.

- Текстове посилання зі стрілкою до повного переліку, наприклад «All work» біля заголовка секції.
- Не для головної дії (там `Button`), не для пунктів меню й посилань усередині речення.
- Обовʼязкові: `children` (напис; стрілка додається сама) і `href`.

```tsx
import { TextLink } from "@/components/TextLink";

<TextLink href="/work">All work</TextLink>
```

### LanguageSwitch

`src/components/LanguageSwitch.tsx`, у Storybook `Components/LanguageSwitch`.

- Перемикач мов EN | SV: один раз у шапці, поруч із `Navigation`.
- `current`: мова поточної сторінки, `en` (за замовчуванням) або `sv`.
- `enHref`: за замовчуванням `/`. `svHref`: за замовчуванням немає.
- Мова без адреси не натискається. Не передавай `svHref`, доки шведської сторінки не існує.

```tsx
import { LanguageSwitch } from "@/components/LanguageSwitch";

<LanguageSwitch current="en" />
```

### WireToUi

`src/components/WireToUi.tsx`, у Storybook `Components/WireToUi`.

- Анімація головного екрана: каркас екрана стає готовим інтерфейсом, курсор натискає кнопку, зʼявляється підтвердження. Один раз на сайті, замінює ілюстрацію; декоративна, не кнопка.
- `className`: лише розташування й розмір у макеті.
- Рух задають класи `wire-to-ui-*` у `globals.css`; за вимкненого руху показується готовий екран.

```tsx
import { WireToUi } from "@/components/WireToUi";

<WireToUi className="h-auto w-full" />
```

### CatYarn

`src/components/CatYarn.tsx`, у Storybook `Components/CatYarn`.

- Інтерактивний котик на головному екрані: кидає клубок туди, куди натиснули, у межах усього екрана (кнопки, посилання й поля працюють як зазвичай). Один раз на сайті; не кнопка для дій.
- `label` (назва для екранних читачів) і `hint` (підказка): у шведській версії передай переклад.
- `className`: лише розташування в макеті.

```tsx
import { CatYarn } from "@/components/CatYarn";

<CatYarn />
```

### ConnectingDots

`src/components/ConnectingDots.tsx`, у Storybook `Components/ConnectingDots`.

- Декоративна сітка точок «Connecting the dots» у правій колонці головного екрана (від 1024 px): біля центра точки стають `highlight`-зірочками (дрібними, прозорими) і сполучаються з ним лініями (центр позначає більша фірмова зірочка); коли мишка поруч, центр іде за нею; на пристроях без мишки центр сам повільно кружляє, поки сітку видно. Один раз на сайті; не кнопка.
- `className`: лише розташування й розмір у макеті.
- Для екранних читачів прихована; за вимкненого руху показується стан спокою.

```tsx
import { ConnectingDots } from "@/components/ConnectingDots";

<ConnectingDots />
```

## Анімації

- Для анімацій на сайті (поява блоків при скролі, послідовна поява карток тощо) використовуємо GSAP (`gsap`, `@gsap/react`); інших бібліотек анімацій не додаємо.
- Код анімацій лежить у `src/app/_animations/`. Секції, сторінки й компоненти лише обгортають ним свій вміст.
- `gsap`, `ScrollTrigger` і `useGSAP` імпортуй із `src/app/_animations/gsap.ts`: плагіни реєструються тільки там.
- Анімації працюють лише в клієнтських компонентах (`"use client"`), через `useGSAP` зі `scope`. Секції й сторінки лишаються серверними.
- За увімкненого зменшення руху (`prefers-reduced-motion`) нічого не рухається: без зсувів, масштабування, паралаксу, малювання ліній, розкриття фото, шлейфу за курсором і самостійного руху. Плавне проявлення (`opacity`) при відкритті й скролі та перехід між сторінками (перетікання) лишаються. У GSAP це два режими одного `gsap.matchMedia()` (як в `Intro` і `Reveal`), у CSS рух пиши з `motion-safe:`. Нову анімацію перевіряй в обох режимах.
- Вихід першого екрана: обгортка `Intro` (`src/app/_animations/Intro.tsx`) і атрибути `data-intro` (`label`, `title`, `text`, `action`, `media`); увесь вихід до 1,5 с. Вступ грає при кожному відкритті сторінки, зокрема після переходу через меню. Приховування до старту задане в `globals.css`. `data-intro` став лише всередині `Intro`.
- Поява при скролі: обгортка `Reveal` (`src/app/_animations/Reveal.tsx`) і атрибути `data-reveal` (`title` і `item` цілим блоком (заголовки на слова не ділимо), `card` — картки кейсів по черзі, `list` рядками по черзі, `line`, `photo`); кожна нова секція чи блок нижче першого екрана має їх отримати. Лінії, що малюються, став компонентом `RevealLine`, а не `border-t`. `data-parallax` на обгортці фото (батьківський блок з `overflow-hidden`) трохи рухає його за скролом. Текст кейсу позначати не треба. Поява триває 500–800 мс, кожен елемент зʼявляється один раз. `Reveal` не вкладай один в один.
- Перехід між сторінками: перетікання 250 мс через `<ViewTransition>` з React у layout сайту, стилі `::view-transition-*` у `globals.css`; без GSAP. Адмінку не зачіпає.
- Шлейф за курсором: `CursorTrail` (`src/app/_animations/CursorTrail.tsx`), лише на першому екрані головної. Дрібні елементи дизайну в кольорах сайту, з відстанню й паузою між ними, щоб не відволікали; лише для мишки, під вмістом. `data-trail-off` вимикає його над блоком.
- Наявні CSS-переходи й анімації (`wire-to-ui-*`, наведення на картки) лишаються в CSS, на GSAP їх не переписуємо.
- Перед будь-якою зміною руху на сайті переглянь скіл `vl-animations` (`.claude/skills/vl-animations/SKILL.md`): там повні правила й перевірка. Для самого GSAP — скіли `gsap-react` і `gsap-scrolltrigger`.
- Після переходу на іншу сторінку й повернення назад усі блоки мають бути видно: анімація не може лишати їх прозорими.

## Правила

- Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуй.
- Секції сторінок лежать у `src/components/sections/`, кожна секція — окремий компонент. Вони не компоненти системи, історій у Storybook не потребують.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Кореневих layout два: сайт `src/app/(site)/layout.tsx` і адмінка `src/app/(keystatic)/layout.tsx`. Нові сторінки сайту клади в `src/app/(site)/`. 404 для невідомих адрес: `src/app/global-not-found.tsx`.

Заповнимо далі.

## Форма заявки

- Форма: `src/app/_components/ContactForm.tsx`; поля й перевірка: `src/app/_data/contact.ts`.
- Серверна функція (Server Action): `submitContact` у `src/app/_actions/contact.ts`.
- Лист надсилається через Resend (пакет `resend`) після перевірки полів і пастки для ботів. Клієнт Resend створюється всередині функції, не на рівні файлу.
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, для сайту в налаштуваннях проєкту на Vercel. У код і в Git його не записуємо.
- Файли `.env*` не відкриваємо й не читаємо.
- Відправник `onboarding@resend.dev` тестовий: листи доходять лише на пошту, на яку зареєстровано Resend.

## Кейси (Keystatic)

- Конфіг і схема колекції «Work»: `keystatic.config.ts`.
- Кейси: файли `content/cases/*.mdoc`; імʼя файлу — це slug (адреса `/work/<slug>`).
- Картинки кейсів (обкладинка, картинка для шерингу, картинки в тексті): `public/images/work/`, теку з slug Keystatic додає сам.
- Читання кейсів: `src/app/_data/cases.ts`; сторінка кейсу `src/app/(site)/work/[slug]/page.tsx`. Чернетки на сайті не показуються.
- Поле Order має бути унікальним: Keystatic цього не перевіряє.
- У кінці кожної сторінки кейсу (і порожньої) стоїть заклик до звʼязку `AboutCta` з кнопкою «Get in touch».
- Перед закликом `AboutCta` на сторінці кейсу стоїть блок «More work» (`src/components/sections/MoreWork.tsx`): інші опубліковані кейси (до трьох) і посилання «All work».
- Картинка в тексті кейсу з `-wide` в кінці назви файлу показується на всю ширину сторінки; інші — в ширину тексту.
- Версія широкої картинки для телефона (нижче `md`): файл з тим самим іменем у `public/images/work-mobile/<slug>/`; кладеться в репозиторій, не через адмінку. Без нього на телефоні показується широка.
- `/work` показує всі опубліковані кейси, головна — перші три з міткою `UX/UI`; порядок задає Order.
- Адмінка `/keystatic` на опублікованому сайті працює в GitHub-режимі: кожне збереження — коміт у репозиторій `viktorialorang/vl-portfolio`. Працюємо в `main`, окремих гілок в адмінці не створюємо.
- Локально (`npm run dev`) режим локальний: правки лишаються у файлах, щоб вони зʼявилися на сайті, їх треба закомітити й запушити. GitHub-режим локально вмикає `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` при запуску dev.
- Превʼю чернеток: кнопка Preview біля кейсу в адмінці (`previewUrl` у `keystatic.config.ts`) веде на `/api/preview?slug=...`. Маршрут пускає лише того, хто увійшов в адмінку й має доступ на запис до репозиторію (перевіряє токен із cookie `keystatic-gh-access-token`), вмикає Draft Mode і відкриває кейс. У превʼю кейс читається з GitHub (`src/app/_data/preview.ts`), тож чернетки й свіжі правки видно до деплою; нагорі плашка з кнопкою Exit preview (`src/app/_components/PreviewBanner.tsx`). Без превʼю чернеток ніде не видно. Превʼю є лише для сторінки кейсу, не для списків.
- Змінні для GitHub-режиму: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (для сайту — в налаштуваннях Vercel). Без них збірка проходить, а API адмінки на сайті відповідає 503.

## Посилання

- Опис головної сторінки: [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (шапка, футер): [docs/layout.md](docs/layout.md)
- Сторінка «Про мене» (`/about`): [docs/about.md](docs/about.md)
- Сторінка «Контакти» (`/contact`): [docs/contact.md](docs/contact.md)
- План сайту: [План сайту-портфоліо (чернетка).md](<План сайту-портфоліо (чернетка).md>)
