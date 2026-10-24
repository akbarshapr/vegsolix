/**
 * Business facts for VEGSOLIX EXPORTS LLP.
 * Single source of truth — components must read from here, never hard-code.
 * Content rules (PLAN.md §1): do not add certifications, capacities, prices,
 * transit times, clients or statistics unless the owner has confirmed them.
 */
export const site = {
  name: "VEGSOLIX EXPORTS LLP",
  shortName: "Vegsolix Exports",
  // TODO(owner): replace with logo files (D3).
  wordmark: { primary: "VEGSOLIX", secondary: "EXPORTS" },
  // TODO(owner): replace with the production domain once confirmed (D6).
  url: "https://vegsolix-exports.vercel.app",
  locale: "en",
  headline: {
    line1: "Fresh Kerala Produce.",
    line2: "Connecting Markets Worldwide.",
  },
  description:
    "VEGSOLIX EXPORTS LLP exports fresh vegetables and fruits from Kerala, India, to importers and wholesalers in the UAE and other international markets.",
  pricingNote: "Quotations on request",
  packingNote: "To be agreed with the buyer",
  contact: {
    phoneDisplay: "+91 73567 23138",
    phoneE164: "+917356723138",
    whatsappNumber: "917356723138",
    // TODO(owner): switch to a domain email once available (D7).
    email: "vegsolixexports@gmail.com",
  },
  address: {
    streetAddress: "8/314A, Thalayolaparambu",
    locality: "Vaikom",
    district: "Kottayam",
    region: "Kerala",
    postalCode: "686605",
    country: "India",
    countryCode: "IN",
  },
  // Photos under /public. Placeholders render until the files exist.
  // TODO(owner): supply real farm / sorting / packing photos (D5).
  photos: {
    hero: {
      src: "/images/hero.webp",
      alt: "Fresh vegetables and fruits from Kerala",
    },
    about: {
      src: "/images/about.webp",
      alt: "Produce being sorted for export in Kerala",
    },
  },
  // TODO(owner): add only if confirmed (D8). Leave empty to show nothing.
  certifications: [] as string[],
  social: {
    // TODO(owner): LinkedIn company page URL.
    linkedin: "",
  },
} as const;

export const fullAddress = [
  site.address.streetAddress,
  site.address.locality,
  site.address.district,
  `${site.address.region} – ${site.address.postalCode}`,
  site.address.country,
].join(", ");
