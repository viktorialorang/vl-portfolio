import { Button } from "@/components/Button";

/** Тимчасова сторінка, поки справжнього вмісту немає. */
export function ComingSoon({
  title,
  text = "This page is in progress. Please check back soon.",
}: {
  title: string;
  text?: string;
}) {
  return (
    <>
      <main className="mb-section px-4 py-12">
        <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6">
          <h1 className="text-section text-ink">{title}</h1>
          <p className="text-lead text-ink-muted">{text}</p>
          <Button variant="secondary" href="/">
            Back to home
          </Button>
        </div>
      </main>
    </>
  );
}
