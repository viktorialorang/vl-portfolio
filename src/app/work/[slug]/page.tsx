import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "../../_components/ComingSoon";
import { allProjects } from "../../_data/projects";

// Усі адреси робіт відомі наперед. Cache Components вимагає хоча б одну.
export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

// Адресу роботи читаємо без Suspense: вимикаємо для цієї сторінки перевірку миттєвого переходу.
export const instant = false;

const findProject =(slug: string) => allProjects.find((project) => project.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = findProject((await params).slug);
  return {
    title: project ? `${project.title} · Viktoria Lorang` : "Viktoria Lorang",
    // Тимчасова сторінка: пошуковим системам її не показуємо.
    robots: { index: false },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return <ComingSoon title={project.title} activeHref="/work" />;
}
