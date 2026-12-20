import { collection, config, fields } from "@keystatic/core";

// Усі картинки кейсів. Теку з адресою кейсу Keystatic додає сам.
const images = { directory: "public/images/work", publicPath: "/images/work/" };

// GitHub-режим на опублікованому сайті (кожне збереження — коміт у репозиторій). Локально правки
// записуються у файли на диску, якщо dev не запущено з NEXT_PUBLIC_KEYSTATIC_GITHUB=1.
// Репозиторій із вмістом: його ж читає превʼю чернеток (src/app/_data/preview.ts).
export const githubRepo = { owner: "viktorialorang", name: "vl-portfolio" };

const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: githubRepo }
    : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      slugField: "slug",
      path: "content/cases/*",
      // Кнопка «Preview» в адмінці відкриває кейс, зокрема чернетку, у режимі превʼю: src/app/api/preview/route.ts.
      previewUrl: "/api/preview?slug={slug}",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "order", "draft"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the case. Shown as the heading of the card and the page.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The end of the page link, for example food-delivery-redesign. Use small Latin letters, numbers and hyphens only. Changing it later breaks old links.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a-z), numbers and hyphens, with no spaces.",
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "What you did in this project, for example Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "When the work was done, for example 2026.",
        }),
        order: fields.integer({
          label: "Order",
          description: "Place in the list of works: 1 comes first. Give every case its own number.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
          label: "Tags",
          description: "Platform and industry, for example Mobile or E-commerce. One tag per item.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short summary",
          description: "One or two sentences. Shown on the card and in search results.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the card and at the top of the case page.",
          ...images,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description: "Say what is in the picture. Read aloud by screen readers and shown if the image does not load.",
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "The preview people see when you send the link in a messenger. Best size: 1200 × 630. If empty, the cover is used.",
          ...images,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick to hide this case from the site while you work on it.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The task, process, solution and result. You can place images between paragraphs. While empty, the page says “This page is in progress”.",
          options: {
            heading: [2, 3],
            blockquote: false,
            code: false,
            codeBlock: false,
            table: false,
            strikethrough: false,
            image: images,
          },
        }),
      },
    }),
  },
});
