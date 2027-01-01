import { Reveal } from "@/app/_animations/Reveal";
import { CaseGrid } from "@/app/_components/CaseGrid";
import { listCaseCards } from "@/app/_data/cases";
import { TextLink } from "@/components/TextLink";

/** Секція «UX/UI work» на головній: перші три кейси з міткою «UX/UI» за полем Order. */
export async function UxCases() {
  const cases = (await listCaseCards()).filter((entry) => entry.tags.includes("UX/UI")).slice(0, 3);
  if (!cases.length) return null;

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-6 px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="mx-auto flex w-full max-w-content flex-col gap-6 lg:gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="work-title"
              data-reveal="title"
              className="text-title-sm text-highlight md:text-title-md lg:text-title xl:text-title-lg"
            >
              UX/UI work
            </h2>
            <div data-reveal="item">
              <TextLink href="/work">All work</TextLink>
            </div>
          </div>
          <CaseGrid cases={cases} headingLevel={3} />
        </div>
      </Reveal>
    </section>
  );
}
