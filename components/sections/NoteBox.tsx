import { catalogueNote } from "@/content/pages";
import { cn } from "@/lib/cn";

/**
 * The PDF's pale-green "Please note" box. When the box itself is wide (a
 * container query, as it also sits in a narrow column), the title moves to
 * the left and the text fills the rest of the box.
 */
export function NoteBox({ className }: { className?: string }) {
  return (
    <aside
      aria-labelledby="catalogue-note"
      className={cn(
        "@container rounded-card bg-subtle-green p-6 sm:p-8",
        className,
      )}
    >
      <div className="@3xl:grid @3xl:grid-cols-[10rem_minmax(0,1fr)] @3xl:gap-8">
        <h2 id="catalogue-note" className="text-base font-medium">
          {catalogueNote.title}
        </h2>
        <p className="mt-2 text-md text-ink @3xl:mt-0">{catalogueNote.body}</p>
      </div>
    </aside>
  );
}
