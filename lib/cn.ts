import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom token names so e.g. `rounded-card` and
// `rounded-control` are treated as conflicting radius classes.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["card", "panel", "control", "pill"],
      font: ["heading", "sans"],
      text: ["2xs", "md", "display", "title", "subtitle", "lead"],
      shadow: ["soft"],
      spacing: ["section", "stack"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
