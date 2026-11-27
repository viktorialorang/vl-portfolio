import { Button } from "@/components/Button";
import { SiteHeader } from "./SiteHeader";

/** Тимчасова сторінка, поки справжнього вмісту немає. */
export function ComingSoon({ title, activeHref }: { title: string; activeHref: string }) {
  return (
    <>
      <SiteHeader activeHref={activeHref} />
      <main className="px-4 py-12">
        <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6">
          <h1 className="text-section text-ink">{title}</h1>
          <p className="text-lead text-ink-muted">This page is in progress. Please check back soon.</p>
          <Button variant="secondary" href="/">
            Back to home
          </Button>
        </div>
      </main>
    </>
  );
}
