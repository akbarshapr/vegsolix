/**
 * All page copy, including the quote message, form errors and availability
 * wording. Plain, specific, active voice, sentence case, no hype.
 * Facts come from the company PDF; do not add claims the owner hasn't confirmed.
 */
import { site } from "@/content/site";

export const common = {
  skipLink: "Skip to content",
  home: "Home",
  logoAlt: `${site.shortName} – home`,
  shareImageAlt: `${site.name} logo`,
  /** Prefilled text of the general WhatsApp buttons. */
  whatsappGreeting: `Hello ${site.name}, I'd like to ask about your products.`,
  menuOpen: "Open menu",
  menuClose: "Close menu",
  mainNavLabel: "Main",
  breadcrumbLabel: "Breadcrumb",
  newTab: " (opens in a new tab)",
  viewProducts: "View products",
  phone: "Phone",
  whatsapp: "WhatsApp",
  email: "Email",
  address: "Address",
  chatOnWhatsapp: "Chat on WhatsApp",
  openMaps: "Open in Google Maps",
  stepLabel: (n: number) => `Step ${n}: `,
  optional: " (optional)",
};

export const trustPoints = [
  {
    title: `Since ${site.wholesaleSince}`,
    body: "Vegetable wholesale experience",
  },
  { title: "Own farms", body: "Part of our produce is grown by us" },
  // TODO(owner): the PDF says "Best Prices". Using "competitive prices" until the owner confirms.
  {
    title: "Farm-direct supply",
    body: "Competitive prices on produce from South India",
  },
];

export const whyBuyers = {
  eyebrow: "Our strengths",
  title: "Why buyers work with us",
  points: [
    {
      title: "Own farms and wholesale experience",
      // TODO(owner): the PDF says "the best price".
      body: "Direct control over quality and supply, so we can offer competitive prices.",
    },
    {
      title: "Careful grading and packing",
      body: "Produce is sorted and packed as per the buyer's requirement.",
    },
    {
      title: "Flexible supply",
      body: "Mixed-product consignments and custom packing on request.",
    },
    {
      title: "Clear communication",
      body: "Prompt quotations and availability updates through each season.",
    },
  ],
};

export const orderSteps = [
  {
    title: "Send your enquiry",
    body: "Tell us the products, quantities, destination port and preferred packing.",
  },
  {
    title: "Receive our quotation",
    body: "We reply with current prices and supply capacity.",
  },
  {
    title: "Confirm specifications",
    body: "Agree on grade, size, packing and shipment schedule. Samples can be discussed.",
  },
  {
    title: "Order and packing",
    body: "Produce is sourced, graded and packed as per your requirement.",
  },
  {
    title: "Dispatch and documents",
    body: "We coordinate shipping and the documentation for your consignment.",
  },
];

/** The catalogue's "Please note" box (PDF page 5). */
export const catalogueNote = {
  title: "Please note",
  body: "Packing is arranged as per the buyer's requirement for every product. Availability windows are indicative and depend on the season and crop. Current prices and supply capacity are in our price & availability sheet. Contact us for the latest version.",
};

export const ctaCopy = {
  title: "Get in touch",
  body: "Tell us the products, quantities, destination port and preferred packing. We reply with current prices and supply capacity.",
};

export const homeCopy = {
  seo: {
    /** Also the default title of every page without its own. */
    title: `${site.shortName} – Fresh vegetables and fruits from South India`,
    description: site.description,
  },
  hero: {
    eyebrow: site.tagline,
    title: "Fresh vegetables and fruits from South India for UAE buyers",
    lead: "Vegsolix Exports LLP is a Kerala-based exporter with its own farms. We also buy directly from growers across South India. We supply importers, wholesalers and distributors in the quantities and packing that suit their market.",
  },
  trustLabel: "At a glance",
  categories: {
    eyebrow: "Products",
    title: "What we export",
    body: "Fresh produce from South India, from chillies and roots to seasonal specials.",
    linkPrefix: "See",
  },
  featured: {
    eyebrow: "Catalogue",
    title: "A selection of our products",
    body: "Add products to your enquiry and send one request for all of them.",
    link: "View all products",
  },
  steps: {
    eyebrow: "How to order",
    title: "From enquiry to dispatch",
    link: "See how ordering works",
  },
};

export const aboutCopy = {
  title: "About us",
  seo: {
    description: `Vegsolix Exports LLP is a Kerala-based exporter of fresh produce, with its own farms and a vegetable wholesale business running since ${site.wholesaleSince}.`,
  },
  intro:
    "A Kerala-based exporter of fresh vegetables, fruits and agricultural produce from South India.",
  who: {
    title: "Who we are",
    paragraphs: [
      `Vegsolix Exports LLP is a Kerala-based exporter of fresh vegetables, fruits and agricultural produce. We grow part of our produce on our own farms around South India. We have run a vegetable wholesale business since ${site.wholesaleSince}. That gives us more than two decades of experience in sourcing, grading and supplying fresh produce.`,
      "Because we grow part of our produce and buy directly from growers across South India, we can offer competitive prices. Importers, wholesalers and distributors get dependable quality and supply, in the quantities and packing that suit their market.",
    ],
  },
  trustLabel: "At a glance",
  categories: {
    eyebrow: "Products",
    title: "What we export",
    link: "View all products",
  },
};

export const productsCopy = {
  title: "Products",
  seo: {
    description:
      "The Vegsolix Exports catalogue: chillies and roots, everyday vegetables, fruits and seasonal specials from South India, with minimum order, packing and indicative availability.",
  },
  intro:
    "Fresh vegetables, fruits and produce from South India. Add the products you need to your enquiry, then send one request for all of them.",
  searchLabel: "Search products",
  searchHint:
    "You can also search by other names, such as okra, amla or koorka.",
  filterLabel: "Product group",
  allLabel: "All products",
  resultCount: (n: number) =>
    n === 1 ? "Showing 1 product" : `Showing ${n} products`,
  empty: {
    title: (query: string) => `No products match “${query}”`,
    body: "Check the spelling or try another name. We also source other seasonal vegetables and fruits on request, so ask us about it.",
    clear: "Clear search",
    ask: "Ask about it",
  },
  seasonNote: "Months are indicative and depend on the season and crop.",
  card: {
    minOrder: "Min. order",
    packing: "Packing",
    availability: "Availability",
  },
};

/** Availability wording from the catalogue (PDF page 5). `months` is a range such as "Nov–Mar". */
export const availabilityCopy = {
  yearRound: "Year-round",
  peak: (months: string) => `Year-round, peak ${months}`,
  seasonal: (months: string) => `Seasonal, approx. ${months}`,
  ask: "Seasonal; ask for current list",
};

export const enquiryCopy = {
  add: "Add to enquiry",
  remove: "Remove",
  added: "In your enquiry",
  count: (n: number) =>
    n === 1 ? "1 product in your enquiry" : `${n} products in your enquiry`,
  continue: "Continue",
  continueSuffix: " to quote form",
  announceAdded: (name: string) => `${name} added to your enquiry.`,
  announceRemoved: (name: string) => `${name} removed from your enquiry.`,
};

export const howToOrderCopy = {
  title: "How to order",
  seo: {
    description:
      "How to order fresh produce from Vegsolix Exports: send your enquiry, receive a quotation, confirm specifications, then order, packing, dispatch and documents.",
  },
  intro:
    "Five steps from your first message to dispatch. Start with the quote form, WhatsApp, email or a phone call.",
  stepsTitle: "How to place an order",
  faqTitle: "Common questions",
  faqs: [
    {
      q: "What is the minimum order?",
      a: "The minimum order is on request. Tell us the products and quantities you need, and we confirm what we can supply in our quotation.",
    },
    {
      q: "Where can I see prices and supply capacity?",
      a: "Current prices and supply capacity are in our price & availability sheet. We reply to each enquiry with current prices and supply capacity, and you can ask us for the latest sheet.",
    },
    {
      q: "How is the produce packed?",
      a: "Packing is arranged as per the buyer's requirement for every product. Tell us your preferred packing in your enquiry.",
    },
    {
      q: "Can I order several products in one shipment?",
      a: "Yes. Mixed-product consignments and custom packing are available on request.",
    },
    {
      q: "Are the availability months fixed?",
      a: "No. Availability windows are indicative and depend on the season and crop. We send availability updates through each season.",
    },
    {
      q: "Can I see samples first?",
      a: "Samples can be discussed when we confirm specifications such as grade, size and packing.",
    },
    {
      q: "Do you handle shipping and documents?",
      a: "We coordinate shipping and the documentation for your consignment.",
    },
  ],
};

export const quoteCopy = {
  title: "Request a quote",
  seo: {
    description: `Send a quote request to ${site.shortName} by WhatsApp or email, or call ${site.contact.phoneDisplay}. List the products, quantities and destination you need.`,
  },
  intro:
    "Tell us what you need. This form prepares your message, and you then send it yourself from WhatsApp or your email app.",
  formLabel: "Quote request form",
  requiredNote: "Fields marked * are required. Everything else is optional.",
  products: {
    legend: "Products",
    hint: "Choose one or more products. For anything else, choose “Other product” and describe it in your message.",
    quantity: "Quantity",
    unit: "Unit",
    placeholder: "Choose a product",
    other: "Other product (describe it in your message)",
    add: "Add another product",
    remove: (n: number) => `Remove product ${n}`,
    rowLabel: (n: number) => `Product ${n}`,
    packing: "Preferred packing",
    packingHint: "Packing is arranged as per your requirement.",
  },
  delivery: {
    legend: "Delivery",
    destination: "Destination port or airport",
    destinationHint: "Where the goods should arrive.",
    location: "Country or city",
    /** Filled in to start with; the buyer can change it. */
    locationDefault: "United Arab Emirates",
    requiredDate: "Required date",
  },
  details: {
    legend: "Your details",
    name: "Your name",
    company: "Company",
    phone: "Phone or WhatsApp",
    phoneHint: "Include the country code.",
    email: "Email",
  },
  message: {
    label: "Message",
    hint: "Anything else we should know: grade, size, other products or questions.",
    counter: (n: number, max: number) =>
      `${n.toLocaleString("en")} of ${max.toLocaleString("en")} characters`,
  },
  errorSummary: (n: number) =>
    n === 1 ? "Please check 1 field above." : `Please check ${n} fields above.`,
  errors: {
    tooLong: (max: number) =>
      `Keep this to ${max.toLocaleString("en")} characters or fewer.`,
    quantityWithoutProduct:
      "Choose a product for this quantity, or remove the row.",
    quantity:
      "Enter a quantity above zero, like 500 or 2–3, or leave it blank.",
    unknownProduct: "Choose a product from the list.",
    unknownUnit: "Choose a unit from the list.",
    productsOrMessage: "Choose at least one product, or write a message.",
    destination: "Enter the destination port or airport.",
    name: "Enter your name.",
    email: "Enter an email address like name@company.com.",
    phone: "Enter a phone number with the country code, like +971 50 123 4567.",
    requiredDate: "Enter a valid date.",
    describeOther: "Describe the other product in your message.",
  },
  send: {
    whatsapp: "Send on WhatsApp",
    email: "Send by email",
    copy: "Copy message",
    note: "These buttons open WhatsApp or your email app with your message filled in. Nothing reaches us until you press send there.",
  },
  status: {
    whatsapp:
      "WhatsApp should now be open with your message. It has not been sent yet: press send in WhatsApp to send it to us.",
    email:
      "Your email app should now be open with your message. It has not been sent yet: press send in your email app to send it to us.",
    copied:
      "Message copied. Paste it into WhatsApp or an email to us, then send it.",
    copyFailed:
      "Your browser didn't allow copying. Select the text in the message preview below and copy it.",
    fallback: `If nothing opened, copy the message and send it to us on WhatsApp at ${site.contact.phoneDisplay} or by email to ${site.contact.email}.`,
  },
  preview: "Preview your message",
  previewLabel: "Your message",
  aside: {
    title: "Contact us directly",
    body: "Prefer to talk? Call or message us, or write to us by email.",
    note: "Current prices and supply capacity are in our price & availability sheet. Ask us for the latest version.",
  },
};

/**
 * Labels in the quote message that WhatsApp, email and "Copy message" share,
 * and the email subject. lib/quote.ts adds the colons and line breaks.
 */
export const quoteMessageCopy = {
  heading: `Quote request for ${site.name}`,
  products: "Products",
  otherProduct: "Other product (see message)",
  packing: "Packing",
  destination: "Destination",
  location: "Country/city",
  requiredDate: "Required by",
  name: "Name",
  company: "Company",
  phone: "Phone",
  email: "Email",
  message: "Message",
  subject: "Quote request",
  moreProducts: (n: number) => `+${n} more`,
};

export const privacyCopy = {
  title: "Privacy",
  seo: {
    description:
      "How the Vegsolix Exports website handles the information you enter: no cookies, no tracking, and nothing is sent until you send it yourself.",
  },
  intro: "What happens to the information you enter on this website.",
  // TODO(owner): review this note before launch, and again if the site adds a form service, analytics or a map embed.
  sections: [
    {
      title: "No cookies or tracking",
      body: [
        "This website does not set cookies and does not use analytics, advertising or tracking tools.",
      ],
    },
    {
      title: "The quote form",
      body: [
        "The quote form does not send or store anything on a server. When you choose “Send on WhatsApp” or “Send by email”, your browser opens WhatsApp or your email app with the message filled in. Nothing reaches us until you press send there.",
        "When you send the message, we receive what you wrote and the phone number or email address it comes from. We use these details to reply to your enquiry.",
      ],
    },
    {
      title: "Your enquiry list",
      body: [
        "Products you add to your enquiry are saved in your browser's local storage on your device, so the quote form can fill them in. This list is not sent to us. You can remove products on the Products page or in the quote form, or clear your browser's data for this site.",
      ],
    },
    {
      title: "Other services",
      body: [
        "Links to WhatsApp, your email app and Google Maps take you to those services, and their own privacy policies apply.",
        "Like most websites, the server that hosts this site may record standard technical information, such as your IP address and browser type, to deliver and protect the site.",
      ],
    },
    {
      title: "Questions",
      body: [
        `For questions about your information, email us at ${site.contact.email}.`,
      ],
    },
  ],
};

export const notFoundCopy = {
  code: "404",
  title: "Page not found",
  description: "This page could not be found on the Vegsolix Exports website.",
  body: "The page you're looking for doesn't exist or has moved. These links may help.",
  products: "Browse products",
  home: "Go to the home page",
};

export const footerCopy = {
  pagesHeading: "Pages",
  contactHeading: "Contact",
  legal: `© ${site.name}`,
};
