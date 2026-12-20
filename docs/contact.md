# Сторінка «Контакти» — Viktoria Lorang

**Адреса:** `/contact`. **Файли:** `src/app/(site)/contact/page.tsx` (збирає сторінку), секція `src/components/sections/ContactPageSection.tsx`, блок контакту `src/app/_components/ContactSection.tsx` (спільний із головною), форма `src/app/_components/ContactForm.tsx`, тексти й перевірка полів `src/app/_data/contact.ts`, серверна дія `src/app/_actions/contact.ts`.  
**Оновлено:** 15 грудня 2026: сторінку зібрано за десктопним фреймом Figma [239:1208](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=239-1208). Мобільного й планшетного фреймів для контактів немає: ці ширини виведено з наявних правил.  
**Призначення:** щоб рекрутер або дизайн-команда могли написати мені одним кроком: через форму, пошту чи LinkedIn.

Шапка й футер стоять у `src/app/(site)/layout.tsx` і описані в [layout.md](layout.md), на цій сторінці їх немає. Тексти наведено англійською й дослівно. Значення токенів задані тільки в `@theme` у `src/app/globals.css`. Якщо Figma або старий план суперечать цьому документу, діє документ.

## 1. Секції

Сторінка складається з однієї секції: блок контакту. Це той самий компонент `ContactSection`, що в секції «Contact» на головній, лише з H1 замість H2 й іншими відступами під лінією.

| № | Назва | `id` секції | `id` заголовка | Рівень | Компонент | Компоненти системи |
|---|---|---|---|---|---|---|
| 1 | Get in touch | `contact-page` | `contact-title` | H1 | `ContactPageSection` з `ContactSection` (`headingLevel={1}`, `pageTop`) | `FormField`, `Button` |

Поля форми мають `id`: `contact-name`, `contact-email`, `contact-message`, підказка поля `contact-message-hint`, пастка для ботів `contact-reference-code`. На головній блок має `id="contact"` на секції (див. [homepage.md](homepage.md)); заголовок там теж `contact-title`, бо кожен із блоків стоїть на своїй сторінці й не перетинається з іншим.

Один H1 на сторінці. Назву сторінки в `<title>`: «Contact · Viktoria Lorang».

## 2. Розкладка

| Ширина | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Бічні поля | 24 px | 48 px | 64 px | 64 px |
| Від шапки до верхньої лінії | 48 px (`pt-12`) | 64 px (`pt-16`) | 64 px | 64 px |
| Під лінією до мітки | 32 px (`pt-8`) | 32 px | 32 px | 48 px (`xl:pt-12`) |
| До футера | 96 px (власний відступ футера) | 96 px | 96 px | 96 px |

- Ширина контенту до 1152 px (`max-w-content`). Блок відкриває тонка лінія `border-line`.
- Верх поля Name стоїть на одному рівні з міткою **Get in touch** (різниця 0 px; у фреймі 2 px).
- Відстань від лінії до мітки на 1440 px: 49 px (48 px відступу й 1 px лінії).

**Колонки**

- **375:** одна колонка: мітка, заголовок, вступ; форма; «Other ways to connect». Порядок змінюють класи `order-*` (`contents` на лівій колонці).
- **768:** те саме, мітка, заголовок і вступ, форма й «Other ways to connect» займають ¾ ширини контенту.
- **1024:** дві колонки: ліворуч мітка, заголовок, вступ і «Other ways to connect» (5/12), праворуч форма (`gap-12`); зверху вирівняні. Між колонками зірочка `Sparkle` (`lg:left-5/12`, `top-8`).
- **1440:** як на 1024, `gap-16`, зірочка на `top-12`, заголовок `text-display`.

**Стилі тексту**

| Елемент | 375 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| Мітка «Get in touch» | `text-body` | `text-body` | `text-body` | `text-body` |
| H1 | `text-display-sm` | `text-title-md` | `text-title` | `text-display` |
| Вступ | `text-copy` | `text-lead` | `text-lead` | `text-lead` |
| «Other ways to connect» | `text-caption` | `text-caption` | `text-caption` | `text-caption` |
| Посилання «Send me a message», LinkedIn | `text-lead` `font-medium` | те саме | те саме | те саме |

Кольори: `ink` для заголовка й посилань, `ink-muted` для мітки й вступу, `highlight` для слова «meaningful».

## 3. Зміст

**Мітка:** Get in touch.  
**H1:** Let’s create something meaningful. («meaningful» кольором `highlight`).  
**Вступ:** I’m open to UX/UI, product and web design opportunities in Karlstad and beyond. Whether you’re hiring or have a project in mind, I’d love to hear from you.

**Other ways to connect** (під вступом, після лінії; на 375 і 768 під формою)
- **Send me a message** → `mailto:viktoria.lorang@gmail.com`.
- **Connect on LinkedIn ↗** → https://www.linkedin.com/in/viktoria-lorang-49057417a.

Адреса пошти публічна на сайті за рішенням власниці. Behance і CV на сторінці немає.

## 4. Форма

Форма та сама, що на головній. Тексти й помилки лежать у `src/app/_data/contact.ts`.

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
| Missing message | Enter your message. |
| Message over limit | Keep your message to 1,000 characters or fewer. |
| Sending | Sending… |
| Success | Thank you! Your message has been sent. |
| Sending failed | Something went wrong. Please try again or email me. |

**Поведінка**
- Server Action `submitContact` з `useActionState`; `noValidate`, без атрибутів `required`, без помилок під час набору.
- Поля в одну колонку на всіх ширинах. Зведення помилок над формою отримує фокус і веде до кожного поля; помилка стоїть під своїм полем. Підказка повідомлення ховається, поки в полі помилка.
- Сервер повторює перевірки й ігнорує пробіли з країв.
- Пастка для ботів прихована від зору, Tab і скрінрідерів; якщо заповнена, відповідь як на успіх, але нічого не надсилається.
- Під час надсилання кнопка показує **Sending…**, повторне надсилання заблоковане.
- Успіх лише після підтвердженого надсилання. При збої введений текст зберігається.
- Заявка йде листом через Resend на viktoria.lorang@gmail.com; адреса відвідувача стоїть як Reply-To. Ключ `RESEND_API_KEY` лише на сервері: у `.env.local` і на Vercel, не в Git, не на скриншотах, не в змінних, доступних браузеру. Файли `.env*` не відкриваємо (див. [CLAUDE.md](../CLAUDE.md)).

## 5. Стан реалізації

**Зроблено:** сторінка на всіх чотирьох ширинах; доставку листа з форми перевірено локально (лист приходить). Перевірено в превʼю на 375, 768, 1024 і 1440 px: горизонтального скролу немає, один H1, відступи на 1440 px збігаються з фреймом (лінія 64 px під шапкою, мітка 48 px під лінією, 96 px до футера).

**Не підтверджено:** чи додано `RESEND_API_KEY` у Vercel і чи доходить лист з опублікованої версії.

**Розбіжності з фреймом** (через токени проєкту)
- Відстань до футера 96 px (у фреймі 118 px).
- Вступ має ширину 480 px (у фреймі 500), форма 608 px (у фреймі 576), проміжки між рядками 24 px (у фреймі 22).
- Рядок H1 має висоту 68 px (у фреймі 69).
- У фреймі поля порожні й під формою стоїть «I’ll reply to the email address you enter». Тут підказки в полях і «I usually reply within 24 hours.» (слово «usually», щоб це не було жорсткою обіцянкою).

**Прибрано порівняно з попередньою версією сторінки:** окремі канали (пошта з кнопкою копіювання, Behance, Resume), блок «Or write here.» і фото.

## 6. Посилання

- Спільне для всіх сторінок: [layout.md](layout.md).
- Головна: [homepage.md](homepage.md). Про мене: [about.md](about.md).
- План сайту: [План сайту-портфоліо (чернетка).md](<../План сайту-портфоліо (чернетка).md>).
