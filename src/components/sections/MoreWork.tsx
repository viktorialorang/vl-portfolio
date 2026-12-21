import { CaseGrid } from "@/app/_components/CaseGrid";
import { listCaseCards } from "@/app/_data/cases";
import { TextLink } from "@/components/TextLink";

/** Перехід на інші роботи в кінці сторінки кейсу: усі опубліковані кейси, крім відкритого, і посилання на /work. */
export async function MoreWork({ current }: { current: string }) {
  const cases = (await listCaseCards()).filter((entry) => entry.slug !== current).slice(0, 3);
  if (!cases.length) return null;

  return (
    <section aria-labelledby="more-work-title" className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="more-work-title" className="text-section text-ink">
            More work
          </h2>
          <TextLink href="/work">All work</TextLink>
        </div>
        <CaseGrid cases={cases} headingLevel={3} />
      </div>
    </section>
  );
}
