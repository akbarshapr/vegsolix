import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content (not the layout — layouts persist, so their
 * enter/exit never fire). Old page fades out quickly, new page rises in.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
