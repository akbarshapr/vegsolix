import { catalogueNote } from "@/content/pages";
import { cn } from "@/lib/cn";

/** The PDF's pale-green "Please note" box. */
export function NoteBox({ className }: { className?: string }) {
  return (
    <aside
      aria-labelledby="catalogue-note"
      className={cn("rounded-card bg-subtle-green p-6 sm:p-7", className)}
    >
      <h2 id="catalogue-note" className="text-base font-medium">
        {catalogueNote.title}
      </h2>
      <p className="mt-2 max-w-3xl text-[0.9375rem] text-ink">
        {catalogueNote.body}
      </p>
    </aside>
  );
}
