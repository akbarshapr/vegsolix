/**
 * Export services and the enquiry-to-dispatch process.
 * Keep copy neutral: no transit times, capacities or guarantees.
 */
export type Service = {
  title: string;
  body: string;
  icon: "sprout" | "search-check" | "package" | "messages-square";
};

export const services: Service[] = [
  {
    title: "Product sourcing",
    body: "We source vegetables and fruits from farmers and suppliers across Kerala.",
    icon: "sprout",
  },
  {
    title: "Quality selection",
    body: "Produce is sorted and selected to match the specification agreed with you.",
    icon: "search-check",
  },
  {
    title: "Packing discussions",
    body: "Packing type and size are agreed with each buyer before an order is confirmed.",
    icon: "package",
  },
  {
    title: "Enquiry handling",
    body: "Send your requirement by form, WhatsApp, email or phone and we reply with a quotation.",
    icon: "messages-square",
  },
];

export type ProcessStep = { title: string; body: string };

export const processSteps: ProcessStep[] = [
  {
    title: "Enquiry",
    body: "Tell us the product, quantity and destination you need.",
  },
  {
    title: "Quotation",
    body: "We reply with a quotation for your requirement.",
  },
  {
    title: "Packing & order confirmation",
    body: "We agree packing details with you and confirm the order.",
  },
  {
    title: "Dispatch",
    body: "Produce is packed and dispatched to your destination.",
  },
];

export type WhyPoint = { title: string; body: string };

// TODO(owner): review — no claims beyond what the business can stand behind.
export const whyUs: WhyPoint[] = [
  {
    title: "Kerala-based",
    body: "We work from Vaikom, close to the farms we source from.",
  },
  {
    title: "Direct contact",
    body: "Speak to us directly on WhatsApp, phone or email.",
  },
  {
    title: "Agreed packing",
    body: "Packing is discussed and agreed with you for each order.",
  },
  {
    title: "Clear quotations",
    body: "Send your requirement and we reply with a quotation for it.",
  },
];
