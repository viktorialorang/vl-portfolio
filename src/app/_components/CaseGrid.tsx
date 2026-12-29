import { WorkCard } from "@/components/WorkCard";
import type { listCaseCards } from "../_data/cases";

/** Сітка карток кейсів: 1 колонка, від 768 px дві, від 1024 px три. */
export function CaseGrid({
  cases,
  headingLevel,
  intro = false,
}: {
  cases: Awaited<ReturnType<typeof listCaseCards>>;
  headingLevel: 2 | 3;
  /** Картки входять у вихід першого екрана (лише всередині `Intro`). */
  intro?: boolean;
}) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:gap-8">
      {cases.map((entry) => (
        <li key={entry.slug} data-intro={intro ? "card" : undefined}>
          <WorkCard
            title={entry.title}
            description={entry.summary}
            tags={entry.tags.join(" · ")}
            cover={entry.cover ?? undefined}
            coverAlt={entry.coverAlt}
            href={`/work/${entry.slug}`}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}
