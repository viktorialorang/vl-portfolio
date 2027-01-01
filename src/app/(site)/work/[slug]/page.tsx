import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Image from "next/image";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import * as React from "react";
import { AboutCta } from "@/components/sections/AboutCta";
import { MoreWork } from "@/components/sections/MoreWork";
import { Intro } from "../../../_animations/Intro";
import { Reveal } from "../../../_animations/Reveal";
import { ComingSoon } from "../../../_components/ComingSoon";
import { listCaseSlugs, readCase } from "../../../_data/cases";
import { readCasePreview } from "../../../_data/preview";

// Усі адреси кейсів відомі під час збірки. Cache Components вимагає хоча б одну.
export async function generateStaticParams() {
  const slugs = await listCaseSlugs();
  return (slugs.length ? slugs : ["_"]).map((slug) => ({ slug }));
}

// Адресу кейсу читаємо без Suspense: вимикаємо для цієї сторінки перевірку миттєвого переходу.
export const instant = false;

// У режимі превʼю кейс читається з GitHub, з чернетками й свіжими правками; інакше з кешу, лише опубліковані.
const getCase = cache(async (slug: string) => {
  const { isEnabled } = await draftMode();
  return { preview: isEnabled, entry: isEnabled ? await readCasePreview(slug) : await readCase(slug) };
});

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { preview, entry } = await getCase((await params).slug);
  const title = entry ? `${entry.title} · Viktoria Lorang` : "Viktoria Lorang";
  const description = entry?.summary || undefined;
  const shareImage = entry?.ogImage ?? entry?.cover;
  return {
    title,
    description,
    openGraph: shareImage ? { title, description, images: [shareImage] } : undefined,
    // Порожній кейс пошуковим системам не показуємо.
    robots: entry?.hasBody && !preview ? undefined : { index: false },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { preview, entry } = await getCase(slug);
  if (!entry) notFound();
  if (!entry.hasBody && !preview) {
    return (
      <ComingSoon key={slug} title={entry.title}>
        <MoreWork current={slug} />
        <AboutCta />
      </ComingSoon>
    );
  }
  const facts = [entry.role, entry.year, ...entry.tags].filter(Boolean).join(" · ");

  return (
    <main className="mb-section flex flex-col gap-16 pt-12 md:pt-16">
      <div className="px-6 md:px-12 lg:px-16">
        {/* key: інший кейс отримує нову розмітку, а не підправлену після поділу заголовка на слова. */}
        <Intro key={slug}>
          <Reveal delay={0.8}>
          <article className="mx-auto flex w-full max-w-content flex-col gap-8">
            <header className="flex max-w-prose flex-col gap-4">
              {facts && (
                <p data-intro="label" className="text-caption text-ink-muted">
                  {facts}
                </p>
              )}
              <h1 data-intro="title" className="text-title-xs md:text-title-xs-md lg:text-title">
                {entry.title}
              </h1>
              {entry.summary && (
                <p data-intro="text" className="text-lead text-ink-muted">
                  {entry.summary}
                </p>
              )}
            </header>
            {entry.cover && (
              <div data-intro="media" className="relative aspect-cover overflow-hidden rounded-media">
                <div data-parallax className="absolute inset-0">
                  <Image
                    src={entry.cover}
                    alt={entry.coverAlt}
                    fill
                    sizes="(min-width: 1280px) 1152px, 100vw"
                    className="object-cover"
                    // У превʼю картинка ще не задеплоєна й лежить на GitHub: оптимізатор сайту її не бачить.
                    unoptimized={entry.cover.startsWith("http")}
                  />
                </div>
              </div>
            )}
            <div className="case-body">
              {Markdoc.renderers.react(entry.body, React)}
            </div>
          </article>
          </Reveal>
        </Intro>
      </div>
      <MoreWork current={slug} />
      {/* Заклик до зв'язку в кінці кожної роботи: той самий блок, що на сторінці «Про мене». */}
      <AboutCta />
    </main>
  );
}
