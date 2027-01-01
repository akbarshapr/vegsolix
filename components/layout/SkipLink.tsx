import { common } from "@/content/pages";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-control bg-surface px-4 py-3 font-medium text-primary shadow-soft focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {common.skipLink}
    </a>
  );
}
