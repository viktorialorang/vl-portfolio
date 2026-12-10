# Головна сторінка — Viktoria Lorang (ДЗ4)

**Оновлено:** 10 грудня 2026, за рішеннями заняття 7; тексти меню, Hero, About me і Contact оновлено пізніше того ж дня.  
**Обсяг:** головна сторінка для GoIT ДЗ4. Репозиторій ДЗ3, `main`, адреса деплою й дизайн-система лишаються. Інші сторінки й повні кейси описує [план сайту](<../План сайту-портфоліо (чернетка).md>).  
**Аудиторія:** рекрутери й дизайн-команди, які шукають UX/UI-дизайнера в районі Карлстада. Основна мова англійська. Порожні маршрути, мертві посилання й неперекладені заглушки не публікуються.

Тексти сайту наведено англійською й дослівно. Якщо старий план, `CLAUDE.md` або Figma суперечать цьому документу, діє документ.

## 1. Секції

| № | Назва | id | Компоненти системи | Чого бракує |
|---|---|---|---|---|
| 1 | Header | не потрібен | `Navigation`, `LanguageSwitch` | місця для мов у мобільному меню |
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

**Зміст:** Viktoria Lorang → `/` з анімованою зірочкою після імені; меню **Home** → `/`, **Work** → `/#work`, **Contact me** → `/#contact`; перемикач **EN / SV**. Шапка не липка. На телефоні EN / SV стоїть у меню, від 768 px — у шапці справа. SV не натискається, доки немає шведської версії.

- **375:** ім’я та кнопка **Menu**. Меню відкривається під шапкою й зсуває Hero; закривається кнопкою, вибором пункту, кліком поза ним та Escape.
- **768:** ім’я зліва, меню справа в рядок.
- **1024:** як на 768.
- **1440:** як на 768, у межах ширини контенту.

### 2. Hero — `hero`

**Зміст:**
- **Hi, I’m Viktoria.**
- H1: **I design websites and apps with a clear next step.** «clear» кольором `highlight`; «next step» не розривається.
- **UX/UI designer based in Karlstad, Sweden.**
- **View my work →** → `#work` (основна); **Get in touch** → `#contact` (`Button`, `text`).

`WireToUi` і `CatYarn` не входять у цей етап.

- **375:** `text-display-sm`; якщо кнопки не стають у ряд, вони одна під одною, основна на всю ширину.
- **768:** `text-display-md`; перенесення H1 після «apps».
- **1024:** `text-display`; перенесення те саме; на 1024 × 768 видно початок секції робіт.
- **1440:** `text-display-lg`; перенесення те саме; на 1440 × 900 видно початок секції робіт.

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

**Зміст:** мітка **About me**; H2 **I start with what people need, then design what they see.** («see» кольором `highlight`); декоративний завиток; портрет `src/assets/portrait.png`, alt **Viktoria Lorang**.

I design websites and apps, and redesign existing ones. Before deciding how a screen should look, I want to know what someone came there to do. I study the audience and competitors, then move through user flows and wireframes to interactive prototypes in Figma.

Behind that are over eight years in graphic design, from packaging and brand identities to vehicle graphics. At PentoPak I also led the design department. At NIKO I made marketing materials for digital and print, and at IKEA graphic materials in line with the brand.

Designing kitchens at IKEA taught me to turn a customer’s wishes into a layout that suits their space and budget.

I use AI to draft and refine website copy, and I make the final decisions myself.

Кнопки:
- **Contact me** (`Button`, `primary`) → `#contact`.
- **Download CV** (`Button`, `secondary`): запланована. CV поки не публікуємо: ні кнопка, ні сам файл не потрапляють на сайт, доки PDF не виправлено й не перевірено, які особисті дані лишати публічними.

Колонка портрета: 1/2 на телефоні, 1/4 від 768, 3/16 від 1024; фото займає 7/8 колонки. Розміри фото нижче — заміри, а не фіксовані значення.

- **375:** одна колонка: мітка й заголовок, завиток, портрет, біографія, кнопки; фото ≈143 px.
- **768:** той самий порядок; фото ≈147 px.
- **1024:** три колонки: заголовок із завитком і кнопками під ним, портрет, біографія; фото ≈147 px.
- **1440:** як на 1024; фото ≈189 px.

### 6. Contact — `contact`

**Зміст:** мітка **Get in touch**; H2 **Are you hiring? Let’s talk.**  
**I’m looking for a role as a UX/UI, product or web designer in Karlstad, on-site or hybrid. Remote also works. I can start 3 weeks after giving notice.**

Під формою: **Other contacts: Email · LinkedIn**. LinkedIn → https://www.linkedin.com/in/viktoria-lorang-49057417a; Email → `mailto:viktoria.lorang@gmail.com`.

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
- Відправлення через Resend із server action уже в коді (адреса відвідувача як Reply-To); лишилося перевірити доставку локально й додати `RESEND_API_KEY` у Vercel. Ключ тільки на сервері: не в Git, не на скриншотах, не в змінних, доступних браузеру.
- Термін відповіді не обіцяємо.

- **375:** вступ над формою; поля й кнопка на всю ширину.
- **768:** вступ і форма до ¾ контейнера; кнопка за шириною тексту.
- **1024:** вступ зліва, форма справа.
- **1440:** як на 1024, з більшим проміжком.

### 7. Footer

Компонент: `src/components/sections/Footer.tsx`.

**Зміст:**

- **Viktoria Lorang** (`text-heading`), під ним **UX/UI designer · Karlstad, Sweden**.
- **LinkedIn ↗** → https://www.linkedin.com/in/viktoria-lorang-49057417a.
- Лінія `line`, під нею **© Viktoria Lorang** і навігація.
- Навігація: **Work** (поки неактивний: приглушений, не натискається, з поясненням «coming soon» для екранних читачів), **About** → `/#about`, **Contact** → `/#contact`.

Без Back to top. **Behance** додамо після підтвердження адреси.

- **375:** ім’я, профіль і LinkedIn одне під одним зліва; під лінією копірайт і навігація, яка переходить під копірайт, якщо не вміщується.
- **768:** ім’я з профілем зліва, LinkedIn справа; під лінією копірайт зліва, навігація справа.
- **1024:** як на 768.
- **1440:** як на 768, у межах ширини контенту.

## 4. Стан реалізації

«Зроблено» означає зроблено в локальній робочій копії, а не опубліковано. Сайт онлайн старіший за цей документ.

**Тимчасово прибрано зі сторінки:** секції UX/UI work і Graphic design. Кнопка View my work у Hero та пункт Work у меню й підвалі видно, але вони неактивні. Повернути разом із вмістом.

**Зроблено:** шапка з меню; перший екран із двома кнопками; About me; контакт-форма з перевіркою на сервері, збереженням введеного й пасткою для ботів; підвал із LinkedIn і посиланнями на секції. Горизонтального скролу немає на 320, 375, 600, 768, 900, 1024, 1440 і 1920 px (перевірено локально до цього оновлення).

**Виправити:**
1. Основна кнопка Hero не стає на всю ширину, коли кнопки одна під одною.
2. CV: кнопка Download CV вимкнена («CV is coming soon.»), PDF лежить локально в `private/` (Git ігнорує). Перед публікацією прибрати адресу й телефон та виправити «commingsoom» біля Plan & Travel.

**Не реалізовано:**
- картки й сітка UX/UI work (є лише заголовок), неклікабельний стан `WorkCard`, пропорція 16:10;
- вступ, роботи й сітка Graphic design (є лише заголовок), токен 4:3, зображення робіт;
- нові тексти меню: у коді поки попередні (Hero, About me й Contact вже оновлено);
- ключ Resend і перевірка доставки листів;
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
| План сайту, розділ 3 | меню шапки Work / About / Contact і попередній рядок у Contact |

**Відкрите:**
- У заголовку виділено «talk»: підтвердити.
- Підвал лишився з Work / About / Contact, а в меню шапки вже Home / Work / Contact me.
- Підказка, примітка під кнопкою, тексти помилок і «Sending…» лишилися з попередньої версії.
- У плані не названо шість проблем із аудиту A Kids Place, тому опис картки не пояснює, що саме заважало батькам.

## 6. Figma

- [Фрейми головної, усі ширини](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=151-437)
- [Відкрите мобільне меню](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=145-453)
- [Роботи й графічний дизайн, референс](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=100-285)
