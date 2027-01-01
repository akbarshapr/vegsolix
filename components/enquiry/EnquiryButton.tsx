"use client";

import { Check, Plus } from "lucide-react";
import { announce } from "@/components/enquiry/announce";
import { buttonClasses } from "@/components/ui/Button";
import { enquiryCopy } from "@/content/pages";
import { cn } from "@/lib/cn";
import { toggleEnquiry, useEnquiryList } from "@/lib/enquiry-list";

/**
 * Adds a product to the enquiry list or removes it. The button stays mounted
 * when its label changes, so keyboard focus is kept.
 */
export function EnquiryButton({ slug, name }: { slug: string; name: string }) {
  const added = useEnquiryList().includes(slug);

  const onClick = () => {
    toggleEnquiry(slug);
    announce(
      added
        ? enquiryCopy.announceRemoved(name)
        : enquiryCopy.announceAdded(name),
    );
  };

  return (
    <div>
      {added && (
        <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-positive">
          <Check aria-hidden="true" className="size-4" />
          {enquiryCopy.added}
        </p>
      )}
      <button
        type="button"
        onClick={onClick}
        className={cn(
          buttonClasses({ variant: "secondary", className: "w-full" }),
          added &&
            "border-border text-muted hover:border-heading hover:text-heading",
        )}
      >
        {!added && <Plus aria-hidden="true" className="size-5" />}
        {added ? enquiryCopy.remove : enquiryCopy.add}
        <span className="sr-only">: {name}</span>
      </button>
    </div>
  );
}
