/** id of the polite live region rendered once in app/layout.tsx. */
export const ANNOUNCER_ID = "enquiry-announcer";

/** Reads a short message to screen reader users without moving focus. */
export function announce(message: string): void {
  const region = document.getElementById(ANNOUNCER_ID);
  if (!region) return;
  // Clear first so the same message is announced again when repeated.
  region.textContent = "";
  window.setTimeout(() => {
    region.textContent = message;
  }, 50);
}
