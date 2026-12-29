import { Intro } from "@/app/_animations/Intro";
import { Button } from "@/components/Button";

/** Тимчасова сторінка, поки справжнього вмісту немає. */
export function ComingSoon({
  title,
  text = "This page is in progress. Please check back soon.",
  children,
}: {
  title: string;
  text?: string;
  /** Блок під вмістом сторінки, наприклад заклик до зв'язку. */
  children?: React.ReactNode;
}) {
  return (
    <>
      <main className="mb-section flex flex-col gap-16 py-12">
        <Intro>
          <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6 px-4">
            <h1 data-intro="title" className="text-section text-ink">
              {title}
            </h1>
            <p data-intro="text" className="text-lead text-ink-muted">
              {text}
            </p>
            <div data-intro="action">
              <Button variant="secondary" href="/">
                Back to home
              </Button>
            </div>
          </div>
        </Intro>
        {children}
      </main>
    </>
  );
}
