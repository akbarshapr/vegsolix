import { CircleCheck } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { quoteCopy } from "@/content/pages";
import type { SendChannel } from "@/lib/quote-draft";

export const THANKS_TITLE_ID = "quote-thanks-title";

const copy = quoteCopy.done;

/**
 * Takes the form's place once the buyer says they sent the message. It
 * thanks them without claiming the site sent anything.
 */
export function QuoteThanks({
  channel,
  onRestart,
}: {
  channel: SendChannel;
  onRestart: () => void;
}) {
  return (
    <div className="rounded-panel border border-border p-6 sm:p-10">
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-pill bg-subtle-green text-positive"
      >
        <CircleCheck className="size-7" />
      </span>
      <h2
        id={THANKS_TITLE_ID}
        tabIndex={-1}
        className="mt-6 text-title font-medium"
      >
        {copy.title}
      </h2>
      <p className="mt-3 text-lead text-muted">
        {copy.reply[channel]} {copy.cleared}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className={buttonClasses({ size: "lg" })}
        >
          {copy.again}
        </button>
        <ButtonLink href="/products" variant="secondary" size="lg" arrow>
          {copy.browse}
        </ButtonLink>
      </div>
      <p className="mt-8 border-t border-border pt-6 text-muted">{copy.help}</p>
    </div>
  );
}
