import Link from "next/link";
import { Leaf } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight",
        tone === "dark" ? "text-heading" : "text-on-deep",
        className,
      )}
    >
      <Leaf
        aria-hidden="true"
        className={cn(
          "size-6",
          tone === "dark" ? "text-primary" : "text-highlight",
        )}
      />
      <span>
        {site.wordmark.primary}{" "}
        <span className="font-semibold">{site.wordmark.secondary}</span>
        <span className="sr-only"> – home</span>
      </span>
    </Link>
  );
}
