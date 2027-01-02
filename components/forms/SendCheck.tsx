import {
  Check,
  Copy,
  ExternalLink,
  MessageCircleQuestionMark,
} from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { common, quoteCopy } from "@/content/pages";
import type { SendChannel } from "@/lib/quote-draft";

export const SEND_CHECK_TITLE_ID = "send-check-title";

export type CopyItem = "message" | "address";

const copy = quoteCopy.check;

/** The fallback buttons each channel offers if its app didn't open. */
const fallbackActions: Record<SendChannel, ("gmail" | CopyItem)[]> = {
  whatsapp: ["message"],
  email: ["gmail", "message", "address"],
  gmail: ["message", "address"],
  copy: ["address"],
};

/**
 * Asks "Did you send it?" after a send button is used. The site can't see
 * what happens in WhatsApp or the email app, so the buyer tells it: "Yes"
 * clears the form, "Not yet" keeps everything as it is.
 */
export function SendCheck({
  channel,
  gmailHref,
  copied,
  onCopy,
  onGmail,
  onYes,
  onNotYet,
}: {
  channel: SendChannel;
  gmailHref: string;
  /** Which fallback copy button last worked, to show "Copied" on it. */
  copied: CopyItem | null;
  onCopy: (item: CopyItem) => void;
  onGmail: () => void;
  onYes: () => void;
  onNotYet: () => void;
}) {
  const text = copy[channel];
  const small = buttonClasses({ variant: "secondary" });

  return (
    <div className="mt-6 rounded-card border border-border bg-surface p-5 sm:p-6">
      <div className="flex gap-4">
        <span
          aria-hidden="true"
          className="hidden size-11 shrink-0 items-center justify-center rounded-pill bg-subtle-green text-positive sm:flex"
        >
          <MessageCircleQuestionMark className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3
            id={SEND_CHECK_TITLE_ID}
            tabIndex={-1}
            className="text-lg font-medium sm:text-xl"
          >
            {text.title}
          </h3>
          <p className="mt-1 text-muted">{text.body}</p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onYes}
              className={buttonClasses({ size: "lg" })}
            >
              <Check aria-hidden="true" className="size-5" />
              {copy.yes}
            </button>
            <button
              type="button"
              onClick={onNotYet}
              className={buttonClasses({ size: "lg", variant: "secondary" })}
            >
              {copy.notYet}
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">{copy.yesNote}</p>

          <div className="mt-5 border-t border-border pt-5">
            <p className="text-md text-muted">{text.fallback}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {fallbackActions[channel].map((action) =>
                action === "gmail" ? (
                  <a
                    key={action}
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onGmail}
                    className={small}
                  >
                    {quoteCopy.send.gmail}
                    <ExternalLink aria-hidden="true" className="size-4" />
                    <span className="sr-only">{common.newTab}</span>
                  </a>
                ) : (
                  <button
                    key={action}
                    type="button"
                    onClick={() => onCopy(action)}
                    className={small}
                  >
                    {copied === action ? (
                      <Check aria-hidden="true" className="size-4" />
                    ) : (
                      <Copy aria-hidden="true" className="size-4" />
                    )}
                    {copied === action
                      ? copy.copied
                      : action === "message"
                        ? quoteCopy.send.copy
                        : copy.copyAddress}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
