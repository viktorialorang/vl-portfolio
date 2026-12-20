import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import * as React from "react";
import { ComingSoon } from "../../../_components/ComingSoon";
import { listCaseSlugs, readCase } from "../../../_data/cases";

// Усі адреси кейсів відомі під час збірки. Cache Components вимагає хоча б одну.
export async function generateStaticParams() {
  const slugs = await listCaseSlugs();
  return (slugs.length ? slugs : ["_"]).map((slug) => ({ slug }));
}

// Адресу кейсу читаємо без Suspense: вимикаємо для цієї сторінки перевірку миттєвого переходу.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const entry = await readCase((await params).slug);
  const title = entry ? `${entry.title} · Viktoria Lorang` : "Viktoria Lorang";
  const description = entry?.summary || undefined;
  const shareImage = entry?.ogImage ?? entry?.cover;
  return {
    title,
    description,
    openGraph: shareImage ? { title, description, images: [shareImage] } : undefined,
    // Порожній кейс пошуковим системам не показуємо.
    robots: entry?.hasBody ? undefined : { index: false },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const entry = await readCase(slug);
  if (!entry) notFound();
  if (!entry.hasBody) return <ComingSoon title={entry.title} />;
  const facts = [entry.role, entry.year, ...entry.tags].filter(Boolean).join(" · ");

  return (
    <main className="mb-section px-6 pt-12 md:px-12 md:pt-16 lg:px-16">
      <article className="mx-auto flex w-full max-w-content flex-col gap-8">
        <header className="flex max-w-prose flex-col gap-4">
          {facts && <p className="text-caption text-ink-muted">{facts}</p>}
          <h1 className="text-title-xs md:text-title-xs-md lg:text-title">{entry.title}</h1>
          {entry.summary && <p className="text-lead text-ink-muted">{entry.summary}</p>}
        </header>
        {entry.cover && (
          <div className="relative aspect-cover overflow-hidden rounded-media">
            <Image
              src={entry.cover}
              alt={entry.coverAlt}
              fill
              sizes="(min-width: 1280px) 1152px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="case-body">
          {Markdoc.renderers.react(entry.body, React)}
        </div>
      </article>
    </main>
  );
}
