# Homepage — Viktoria Lorang

**Path in the project:** `docs/homepage.md`  
**Scope:** the homepage of Viktoria’s portfolio for GoIT ДЗ4. Keep the existing ДЗ3 repository, `main`, deployment URL and design system. The separate portfolio plan covers other pages and the full case studies.  
**Updated:** 10 December 2026. It describes the current design and the decisions made so far. Items marked **To do** are not built yet.

**Audience:** recruiters and design teams hiring a UX/UI designer in the Karlstad area. English is the default language. Do not publish empty routes or untranslated placeholders.

## 1. Page order and links

| Order | Section | HTML ID | Purpose | Status |
|---|---|---|---|---|
| 1 | Header | none (`#top` scrolls to the page start) | Name and navigation | Done |
| 2 | Hero | `hero` | Role, location, routes to work and CV | Done |
| 3 | UX/UI work | `work` | Three examples of UX/UI work | Heading only |
| 4 | Graphic design | `graphic-design` | Supporting examples of visual design | Heading only |
| 5 | About me | `about` | Design background, IKEA experience and approach to UX/UI | Done |
| 6 | Get in touch | `contact` | Contact form | Form done, email sending to do |
| 7 | Footer | none | Profile link and back to top | Done, Behance to do |

Use a single H1 in Hero and H2s for the content sections. ‘About me’ and ‘Contact’ are small visible labels above their H2s. Do not ship any link that leads to a 404.

## 2. Content and responsive layout

Use the existing Storybook tokens and components. Token values live only in `@theme` in `src/app/globals.css`. Match the same content width and left edge across sections: `max-w-content` (1152 px) and `gap-section` (96 px). Side padding is 24 / 48 / 64 px at 375 / 768 / 1024+. No ad hoc hex values or bracketed utility values.

| Section | 375 px | 768 px | 1024 px | 1440 px |
|---|---|---|---|---|
| Header | Name and menu icon. | Name left, inline nav and EN / SV right. | Same. | Same, aligned to max content width. |
| Hero | Left-aligned stack: greeting, H1, role/location, actions. Actions wrap if needed. | H1 on two lines, larger sizes. | Larger headline. | Largest headline. |
| UX/UI work (**To do**) | One card per row. | Two cards per row. | Three cards per row. | Three cards per row within the content width. |
| Graphic design (**To do**) | One item per row. | Two items per row. | Two items per row, larger images. | Two items per row. |
| About me | Stacked: label and heading, flourish, portrait, biography. | Same, one column. | Three columns: heading and flourish, portrait, biography. | Same. |
| Get in touch | Intro above the form; fields and button full width. | Intro above the form, both three quarters of the width; button fits its text. | Two columns: intro left, form right. | Same with more space between them. |
| Footer | Name and role, LinkedIn below; copyright and Back to top under the divider. | Name left, LinkedIn right; the same bottom row. | Same. | Same, within the content width. |

At each width check horizontal overflow, overlap, legibility, keyboard focus and actual `innerWidth`. Use `next/image` with meaningful alt text for content images and empty alt for decorative ones. Do not add a Hero animation for this submission.

### Header

- Brand: **Viktoria Lorang** as text (as in Figma, no signature logo) → `/`.
- **Work** → `/#work`; **About** → `/#about`; **Contact** → `/#contact`.
- Below `md` the navigation collapses behind an **icon button** (three lines; a cross when open). Its accessible name is **Menu**. The menu closes on selection, outside click or Escape.
- **EN / SV** is shown from `md` up. SV is not clickable until the Swedish version exists.

### Hero — `hero`

- Greeting: **Hi, I’m Viktoria.**
- H1: **I design websites and apps that make the next step clear.** Keep **next step** together and in `highlight`.
- Supporting text: **UX/UI designer based in Karlstad, Sweden.**
- Primary action: **View my work →** → `#work`.
- Secondary action: **Download CV ↗** (`Button`, variant `text`) → `/CV_Viktoria_Lorang_EN.pdf`.

### UX/UI work — `work` (**To do**)

Current H2: **UX/UI work**

| Card | Label | Portfolio copy |
|---|---|---|
| Plan & Travel | UX/UI · Mobile app · Team project | I designed the group voting flow so friends can compare options, vote and add their choice to a shared trip. |
| A Kids Place | UX/UI · Website · Concept redesign | I redesigned a childcare website so parents can find programme details and get to the tour booking in two steps. |
| FitGroup Booking | UX/UI · Website · Team project | I designed the flow for finding group classes, booking a spot and paying online. |

These are course projects, not shipped products or proven user outcomes. If a case page is not ready, show the card without a link. Keep this order.

### Graphic design — `graphic-design` (**To do**)

H2: **Graphic design**  
Intro: **Selected work in packaging, branding and advertising.**

Show the prepared assets in this order: **Packaging labels**, **Cava branding**, **Vehicle and dealership graphics**, **Outdoor advertising**. Show only assets ready to use. Do not link to unpublished case pages.

### About me — `about`

Small label: **About me**  
H2: **I start with what people need, then design what they see.**  
`highlight` on **see** only. Portrait `src/assets/portrait.png`, alt **Viktoria Lorang**. The lilac flourish is decorative.

I’ve worked in graphic design for over eight years, from packaging and brand identities to vehicle graphics. That’s where I developed my eye for layout, typography and colour.

Designing kitchens at IKEA taught me how to turn what a customer wants into a layout that fits their space, their budget and the way they live.

I bring both experiences to UX/UI. During my UX/UI course, I designed websites and apps in Figma, from competitor research and user flows to wireframes and interactive prototypes. Before I decide how a screen should look, I want to know what someone came there to do.

### Get in touch — `contact`

Small label: **Contact**  
H2: **Get in touch** (`highlight` on **touch** only)  
Intro: **Hiring for a UX/UI role or have a design project in mind? I’d love to hear from you.**

| Field or state | English UI text |
|---|---|
| Name label | Name |
| Email label | Email |
| Message label | Message |
| Message hint | Up to 1,000 characters. |
| Submit button | Send message |
| Note under button | I’ll reply to the email address you enter. |
| Validation summary heading | Check the highlighted fields |
| Missing name | Enter your name. |
| Missing email | Enter your email address. |
| Email format | Enter your email address in this format: name@example.com. |
| Missing message | Enter your message. |
| Message over limit | Keep your message to 1,000 characters or fewer. |
| Sending | Sending… |
| Success | Thanks for getting in touch. I’ve received your message and will reply by email. |
| Sending failed | Your message wasn’t sent. Your text is still here. Try again. |

**Form behaviour (done)**
- Server action with `useActionState`; `noValidate`, no `required` attributes, no errors while typing.
- After submit: a summary above the form that receives focus and links to each invalid field, plus the same text beside the field. The message hint is hidden while the message has an error.
- Entered values are kept. The same checks run on the server and ignore leading and trailing spaces.
- Honeypot hidden from view, Tab and screen readers; a filled honeypot gets the success response and nothing happens.
- While pending, the button shows **Sending…** and a second submit is blocked. On success the form is replaced by the success text.

**To do**
- Send the email through Resend from the server action, with the visitor’s address as Reply-To. Show success only after the send succeeds. Until then the form only validates and **no message is delivered**.
- Keep the Resend key server-side and out of Git, screenshots and browser-exposed environment variables.

### Footer

- **Viktoria Lorang**
- **UX/UI designer · Karlstad, Sweden**
- **LinkedIn ↗** → https://www.linkedin.com/in/viktoria-lorang-49057417a
- **Behance** (**To do**): add when the profile URL is confirmed.
- **© Viktoria Lorang**
- **Back to top ↑** → `#top`.

## 3. Open before publishing

- The CV PDF contains a home address and phone number. Decide what to keep; it also has the typo “commingsoom” next to Plan & Travel.
- The contact form must not go live as if it delivers messages while sending is not connected.
- Decide whether EN / SV should show before the Swedish version exists.

## 4. Figma references

- [Homepage frames, all widths](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=151-437) (current source; differences are listed above)
- [Mobile menu open](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=145-453)
- [Selected work and graphic design reference](https://www.figma.com/design/7ENyyvgA5k5g5ssayN8h3j/Portfolio?node-id=100-285)
