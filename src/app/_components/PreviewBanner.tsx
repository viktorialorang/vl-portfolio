import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/Button";

async function exitPreview() {
  "use server";
  (await draftMode()).disable();
  redirect("/work");
}

/** Плашка режиму превʼю з кнопкою виходу. Відвідувачам нічого не показує. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <aside role="status" className="border-b border-line bg-accent-soft px-6 py-2 md:px-12 lg:px-16">
      <div className="mx-auto flex w-full max-w-content flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-body font-medium text-ink">
          Preview mode: you see drafts and the latest saved changes. Visitors don’t.
        </p>
        <form action={exitPreview}>
          <Button type="submit" variant="secondary">
            Exit preview
          </Button>
        </form>
      </div>
    </aside>
  );
}
