# Головна сторінка — Viktoria Lorang (ДЗ4)

**Оновлено:** 15 грудня 2026: Header, Hero, About me, Contact і Footer приведено до десктопного фрейма [Figma 216:534](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=216-534). Раніше: рішення заняття 7 (10 грудня).  
**Обсяг:** головна сторінка для GoIT ДЗ4. Репозиторій ДЗ3, `main`, адреса деплою й дизайн-система лишаються. Інші сторінки й повні кейси описує [план сайту](<../План сайту-портфоліо (чернетка).md>).  
**Аудиторія:** рекрутери й дизайн-команди, які шукають UX/UI-дизайнера в районі Карлстада. Основна мова англійська. Порожні маршрути, мертві посилання й неперекладені заглушки не публікуються.

Тексти сайту наведено англійською й дослівно. Якщо старий план, `CLAUDE.md` або Figma суперечать цьому документу, діє документ.

## 1. Секції

| № | Назва | id | Компоненти системи | Чого бракує |
|---|---|---|---|---|
| 1 | Header | не потрібен | `Navigation` (`LanguageSwitch` прибрано до шведської версії) | перемикача мов у мобільному меню, коли він повернеться |
| 2 | Hero | `hero` | `Button` (`primary`, `text`) | повної ширини лише тоді, коли кнопки не стають у ряд |
| 3 | UX/UI work | `work` | `WorkCard` | неклікабельного стану, пропорції 16:10 |
| 4 | Graphic design | `graphic-design` | готового немає | прев’ю роботи без посилання, пропорції 4:3 |
| 5 | About me | `about` | `Button` | нічого |
| 6 | Contact | `contact` | `FormField`, `Button` | зведення помилок і повідомлень про результат як компонентів |
| 7 | Footer | не потрібен | готового немає | стилю посилань підвалу |

Один H1 (у Hero), H2 для змістових секцій. «About me» та «Contact» — малі видимі мітки над своїми H2.

## 2. Спільні правила розкладки

Значення токенів задані тільки в `@theme` у `src/app/globals.css`.

| Ширина | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Бічні поля | 24 px | 48 px | 64 px | 64 px |

- Ширина контенту до 1152 px (`max-w-content`), між секціями 96 px (`gap-section`).
- На 600 px діють мобільні правила, на 900 px — планшетні. На 320 px немає горизонтального скролу.
- Крок `xl` починається з 1280 px.

**Сітки в секціях із роботами:**

| Проміжок | 375 | 768 | 1024 | 1440 | Токени |
|---|---|---|---|---|---|
| Між картками й роботами, у рядах і колонках | 16 px | 24 px | 24 px | 32 px | `gap-4 md:gap-6 xl:gap-8` |
| Заголовок → вступ | 12 px | 12 px | 12 px | 12 px | `gap-3` |
| Вступ → сітка (без вступу: заголовок → сітка) | 24 px | 24 px | 32 px | 32 px | `gap-6 lg:gap-8` |

**Відступи, що є в коді зараз:**

| Місце | Токени |
|---|---|
| Header | `py-2`, від 768 `py-4`; ряд `gap-4`, права група від 768 `gap-6` |
| Hero | зверху `pt-12`, від 768 `pt-16`, від 1280 `pt-section`; блоки `gap-6`, від 768 `gap-8`; текст `gap-4`; кнопки `gap-4`, від 768 `gap-6` |
| UX/UI work, Graphic design | поки лише заголовок; внутрішні проміжки в таблиці сіток |
| About me | верхня лінія й `pt-8`, від 1280 `pt-12`; блоки `gap-8`; колонки від 1024 `gap-12`; колонка заголовка `gap-4`, від 1024 `gap-6`; біографія `gap-4`, від 1024 `gap-6`; кнопки `gap-4` |
| Contact | верхня лінія й `pt-8`; блоки `gap-8`; колонки від 1024 `gap-12`, від 1280 `gap-16`; вступ `gap-3`; форма `gap-4`; кнопка й примітка `gap-2` |
| `WorkCard` | `p-4`, `gap-2`, `rounded-card` |
| Footer | `mt-section`, `pt-8`, `pb-4`; блоки `gap-4`; ім’я й профіль `gap-2` нижче 768; посилання `gap-6` |

## 3. Опис секцій

### 1. Header

**Зміст:** Viktoria Lorang → `/` з анімованою зірочкою після імені (клік відкриває головну наново); меню **Work** (поки неактивний) → `/#work`, **About** → `/#about`, **Contact** → `/#contact`. Перемикача мов EN / SV поки немає: його прибрано до шведської версії (компонент `LanguageSwitch` лишається в системі). Шапка не липка.

- **375:** ім’я та кнопка **Menu**. Меню відкривається під шапкою й зсуває Hero; закривається кнопкою, вибором пункту, кліком поза ним та Escape.
- **768:** ім’я зліва, меню справа в рядок.
- **1024:** як на 768.
- **1440:** як на 768, у межах ширини контенту.

### 2. Hero — `hero`

**Зміст:**
- **Hi, I’m Viktoria.**
- H1: **I design digital experiences that work for people and businesses.** «people and businesses» кольором `highlight`.
- **UX/UI designer based in Karlstad, Sweden, combining usability, visual design and business needs.**
- **View my work** (основна, поки неактивна: «Work is coming soon.») → `#work`; **Get in touch** → `#contact` (`Button`, `text`).
- `ConnectingDots`: сітка точок, центр іде за мишкою або пальцем. Від 1024 px праворуч від тексту, на менших ширинах під кнопками по центру (4/5 ширини на 375).
- `WireToUi` і `CatYarn` на головній не використовуються.

- **375:** `text-display-sm`; кнопки в ряд (між ними 16 px), під ними сітка точок.
- **768:** `text-display-md`; кнопки в ряд, між ними 32 px; сітка точок під ними.
- **1024:** `text-display`; текст 7/12, сітка точок 5/12.
- **1440:** те саме, у межах ширини контенту.

### 3. UX/UI work — `work`

**Зміст:** H2 **UX/UI work**. Картка: обкладинка 16:10 → мітка → назва → опис → **Case study coming soon**.

Зараз жоден кейс не опублікований: картки не клікабельні, без стрілки, hover і фокуса. На `/work` та заглушки посилань немає. Обкладинки готуються під 16:10 без обрізання важливих частин інтерфейсу.

Порядок і чернетки описів (факти з плану сайту; без тестування з користувачами):

| Назва | Мітка | Опис |
|---|---|---|
| Plan & Travel | UX/UI · Mobile app · Team project | Trip planning meant searching many sites and long chats. I designed booking and group voting, so friends can choose dates and stays together and see the result. |
| A Kids Place | UX/UI · Website · Concept redesign | An audit found six problems on a childcare website. In my solo redesign, programmes are grouped by age, prices are written as text and booking a tour takes two steps. |
| FitGroup Booking | UX/UI · Website · Team project | Finding and booking group classes was hard. I designed filtered search, popular classes, booking, payment and reviews, adapted for tablet and mobile. |

- **375:** 1 колонка; між картками 16 px; заголовок → сітка 24 px.
- **768:** 2 колонки, третя картка зліва; між картками 24 px; заголовок → сітка 24 px.
- **1024:** 3 колонки; між картками 24 px; заголовок → сітка 32 px.
- **1440:** 3 колонки; між картками 32 px; заголовок → сітка 32 px.

### 4. Graphic design — `graphic-design`

**Зміст:** H2 **Graphic design**; вступ **Selected work in packaging, branding and advertising.**; роботи: **Packaging labels**, **Vehicle and dealership graphics**, **Outdoor advertising**. **Cava branding** стане другим, коли буде готове зображення.

Підписи під прев’ю. Прев’ю 4:3 (окремий токен), зображення вписане без обрізання. Без окремих кейсів, посилань і збільшення по кліку на цьому етапі.

- **375:** 1 колонка; між роботами 16 px; заголовок → вступ 12 px; вступ → сітка 24 px.
- **768:** 2 колонки, непарна робота зліва; між роботами 24 px; 12 px; 24 px.
- **1024:** 2 колонки; між роботами 24 px; 12 px; 32 px.
- **1440:** 2 колонки; між роботами 32 px; 12 px; 32 px.

### 5. About me — `about`

**Зміст:** мітка **About me**; H2 **I start with what people need, then design what they see.** («see» кольором `highlight`); портрет `src/assets/portrait.webp`, alt **Viktoria Lorang**.

I’m a UX/UI designer based in Karlstad, Sweden, with over eight years of experience in graphic design and a background in IT.

My approach combines user-centered thinking, visual communication and an understanding of real business needs.

Портрет стоїть перед заголовком і кнопкою на всіх ширинах. Кнопка **More about me** (`Button`, `primary`) → `/about`. Кнопок Contact me і Download CV на головній більше немає: CV поки не публікуємо (див. розділ 4).

- **375:** одна колонка за мобільним фреймом Figma 220:566: мітка, портрет (4/5 ширини, по центру), заголовок, абзаци, кнопка.
- **768:** те саме, портрет 1/3 ширини.
- **1024:** дві колонки: портрет 5/12 ліворуч, текст праворуч, вирівняні по центру.
- **1440:** як на 1024, у межах ширини контенту.

### 6. Contact — `contact`

**Зміст:** мітка **Get in touch**; H2 **Let’s create something meaningful.** («meaningful» кольором `highlight`).  
**I’m open to UX/UI, product and web design opportunities in Karlstad and beyond. Whether you’re hiring or have a project in mind, I’d love to hear from you.**

Під вступом, після лінії: **Other ways to connect** — **Send me a message** → `mailto:viktoria.lorang@gmail.com`; **Connect on LinkedIn ↗** → https://www.linkedin.com/in/viktoria-lorang-49057417a. Між колонками від 1024 px анімована зірочка.

| Поле або стан | Текст |
|---|---|
| Field 1 label | Name |
| Field 1 placeholder | Your name |
| Field 2 label | Email |
| Field 2 placeholder | Your email |
| Field 3 label (багаторядкове) | Message |
| Field 3 placeholder | Write your message here... |
| Field 3 hint | Up to 1,000 characters. |
| Submit button | Send message |
| Note under button | I usually reply within 24 hours. |
| Validation summary heading | Check the highlighted fields |
| Missing name | Enter your name. |
| Missing email | Enter your email address. |
| Email format | Enter your email address in this format: name@example.com. |
| Missing field 4 | Enter your message. |
| Field 3 over limit | Keep your message to 1,000 characters or fewer. |
| Sending | Sending… |
| Success | Thank you! Your message has been sent. |
| Sending failed | Something went wrong. Please try again or email me. |

**Поведінка форми**
- Server action з `useActionState`; `noValidate`, без атрибутів `required`, без помилок під час набору.
- Поля в одну колонку на всіх ширинах. Зведення помилок над формою отримує фокус і веде до кожного поля; помилка стоїть під своїм полем. Підказка повідомлення ховається, поки в полі помилка.
- Сервер повторює перевірки й ігнорує пробіли з країв.
- Пастка для ботів прихована від зору, Tab і скрінрідерів; якщо заповнена, відповідь як на успіх, але нічого не надсилається.
- Під час надсилання кнопка показує **Sending…**, повторне надсилання заблоковане.
- Для звичайної заявки успіх лише після підтвердженого надсилання. При збої введений текст зберігається.

**To do**
- Відправлення через Resend із server action уже в коді (адреса відвідувача як Reply-To); доставку листів перевірено локально (лист приходить); перед публікацією `RESEND_API_KEY` має бути й у Vercel (чи додано, не підтверджено). Ключ тільки на сервері: не в Git, не на скриншотах, не в змінних, доступних браузеру.
- Під кнопкою стоїть «I usually reply within 24 hours.» (слово «usually», щоб це не було жорсткою обіцянкою).

- **375:** вступ над формою; поля й кнопка на всю ширину.
- **768:** вступ і форма до ¾ контейнера; кнопка за шириною тексту.
- **1024:** вступ зліва, форма справа.
- **1440:** як на 1024, з більшим проміжком.

### 7. Footer

Компонент: `src/components/sections/Footer.tsx`.

**Зміст:**

- **Viktoria Lorang** (`text-heading`) із зірочкою, під ним **UX/UI designer · Karlstad, Sweden**.
- **LinkedIn ↗** → https://www.linkedin.com/in/viktoria-lorang-49057417a; **Behance ↗** (поки неактивний, адреси профілю немає).
- Лінія `line`, під нею **© Viktoria Lorang** і навігація.
- Навігація: **Work** (поки неактивний: приглушений, не натискається, з поясненням «coming soon» для екранних читачів), **About** → `/#about`, **Contact** → `/#contact`.

Без Back to top. Behance стане посиланням після підтвердження адреси.

- **375:** ім’я, профіль і LinkedIn одне під одним зліва; під лінією копірайт і навігація, яка переходить під копірайт, якщо не вміщується.
- **768:** ім’я з профілем зліва, LinkedIn справа; під лінією копірайт зліва, навігація справа.
- **1024:** як на 768.
- **1440:** як на 768, у межах ширини контенту.

## 4. Стан реалізації

Усе, що тут названо «зробленим», опубліковано в `main` (коміт `9b8817a`, 15 грудня 2026) на https://vl-portfolio-tawny.vercel.app. Форму на опублікованому сайті ще не перевірено.

**Тимчасово прибрано зі сторінки:** секції UX/UI work і Graphic design. Кнопка View my work у Hero та пункт Work у меню й підвалі видно, але вони неактивні. Повернути разом із вмістом.

**Зроблено за фреймами 216:534 (десктоп) і 220:566 (мобільний 375):** шапка (перемикач мов EN / SV поки прибраний), Hero із сіткою точок, About me з кнопкою More about me, Contact із блоком «Other ways to connect», підвал із Behance. Нижче перелічено й раніше зроблене: шапка з меню; перший екран із двома кнопками; About me; контакт-форма з перевіркою на сервері, збереженням введеного й пасткою для ботів; підвал із LinkedIn і посиланнями на секції. Горизонтального скролу немає на 375, 768, 1024 і 1440 px (перевірено в превʼю після оновлення; 320, 600, 900 і 1920 px після нього не перевірялися).

**Виправити:**
1. CV: кнопка Download CV вимкнена («CV is coming soon.»), PDF лежить локально в `private/` (Git ігнорує). Перед публікацією прибрати адресу й телефон та виправити «commingsoom» біля Plan & Travel.

**Не реалізовано:**
- картки й сітка UX/UI work (є лише заголовок), неклікабельний стан `WorkCard`, пропорція 16:10;
- вступ, роботи й сітка Graphic design (є лише заголовок), токен 4:3, зображення робіт;
- підтвердження ключа Resend у Vercel і тест форми на опублікованому сайті;
- шведська версія з перемикачем мов, посилання на Behance.

## 5. Розбіжності з іншими джерелами

| Джерело | Розбіжність |
|---|---|
| `CLAUDE.md` | на головному екрані `WireToUi` і `CatYarn` |
| `CLAUDE.md` | обкладинка 5:2; `WorkCard` завжди посилання |
| `CLAUDE.md` | на головній обидва ряди по три картки `WorkCard` |
| `src/app/_data/projects.ts` | інші описи, «Workout booking» замість «FitGroup Booking», мітка «Redesign» |
| `Navigation`, `CLAUDE.md` | меню Work / About / Contact замість Home / Work / Contact me |
| План сайту | графічний дизайн — кейси на сторінці Work |
| План сайту | у контактах також CV |
| План сайту, розділ 2 | меню Home / Work / Contact me; у коді Work / About / Contact, а Home це ім'я в шапці |
| План сайту, розділ 2 | перемикач EN \| SV і описи обома мовами; зараз лише англійська, перемикач прибрано до шведської версії |
| План сайту, розділ 2 | «Про мене» не окрема сторінка; у проєкті є `/about` зі старим текстом, на яку веде More about me |
| План сайту, розділ 3 | About me: кнопки Contact me і Download CV, досвід в IKEA; на головній лише More about me |
| План сайту, розділ 3 і питання 10 | рядок «I’m open to full-time UX/UI roles and design projects.» і робота на місці в Карлстаді; на сайті «UX/UI, product and web design opportunities in Karlstad and beyond» |
| План сайту, питання 16 | відповіді про процес роботи немає, блок «Як я працюю» не робимо |
| План сайту | у розділі 2 графічний дизайн «теж кейси», у розділі 3 «без окремих кейсів» |

**Відкрите:**
- Є фрейм планшета 220:852 (768): його ще не звірено, 768 виведено з наявних правил. Перемикач мов, який є у фреймах, прибрано до шведської версії; мобільне меню зроблено іконкою-гамбургером.
- Розмір тексту на телефоні взято з найближчих токенів (H1 40 px замість 36, абзаци 16 px).
- Фрейм показує порожні поля й примітку «I’ll reply to the email address you enter.»; на сайті лишено підказки в полях і «I usually reply within 24 hours.», бо їх було погоджено пізніше: підтвердити.
- View my work у фреймі виглядає активною; на сайті вона неактивна, доки немає секцій робіт.
- Кнопка More about me веде на `/about`, а текст тієї сторінки старий і не збігається з новим About me.
- «Send me a message» зроблено посиланням на пошту; шар у фреймі зветься «Contact form shortcut»: підтвердити, чи має воно вести до форми.
- Behance ↗ у підвалі неактивний, доки немає адреси профілю.
- Підказка, примітка під кнопкою, тексти помилок і «Sending…» лишилися з попередньої версії.
- У плані не названо шість проблем із аудиту A Kids Place, тому опис картки не пояснює, що саме заважало батькам.

## 6. Figma

- [Фрейми головної, усі ширини](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=151-437)
- [Відкрите мобільне меню](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=145-453)
- [Роботи й графічний дизайн, референс](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=100-285)
