import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

/** Floating WhatsApp button; its label slides out on hover/focus. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl(
        `Hello ${site.name}, I'd like to enquire about your products.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-4 z-30 inline-flex h-14 items-center rounded-pill bg-primary pr-4 pl-4 text-on-primary shadow-lift transition-all duration-500 ease-out-expo hover:bg-primary-hover focus-visible:bg-primary-hover sm:right-6 sm:bottom-6 print:hidden"
    >
      <MessageCircle aria-hidden="true" className="size-6 shrink-0" />
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-out-expo group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden font-semibold whitespace-nowrap">
          <span className="pl-2">Chat on WhatsApp</span>
        </span>
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
