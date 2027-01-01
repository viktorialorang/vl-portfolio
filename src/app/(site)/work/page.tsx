import type { Metadata } from "next";
import { Intro } from "../../_animations/Intro";
import { Reveal } from "../../_animations/Reveal";
import { CaseGrid } from "../../_components/CaseGrid";
import { listCaseCards } from "../../_data/cases";

export const metadata: Metadata = {
  title: "Work · Viktoria Lorang",
  description: "UX/UI case studies and graphic design work by Viktoria Lorang.",
};

export const instant = false;

export default async function WorkPage() {
  const cases = await listCaseCards();

  return (
    <main className="mb-section px-6 pt-12 md:px-12 md:pt-16 lg:px-16">
      <Intro>
        <div className="mx-auto flex w-full max-w-content flex-col gap-6 lg:gap-8">
          <h1 data-intro="title" className="text-title-sm text-highlight md:text-title-md lg:text-title xl:text-title-lg">
            Work
          </h1>
          {/* Пауза: спершу зʼявляється заголовок, потім картки. */}
          <Reveal delay={0.5}>
            <CaseGrid cases={cases} headingLevel={2} />
          </Reveal>
        </div>
      </Intro>
    </main>
  );
}
