/**
 * Business facts for VEGSOLIX EXPORTS LLP. This is the single source of
 * truth: every component, link and structured-data block reads from here.
 *
 * Source: the company profile & catalogue PDF (Edition 2026), kept locally at
 * docs/vegsolix-company-profile.pdf. Do not add certifications, capacities,
 * prices, transit times, clients or statistics that the owner has not
 * confirmed.
 */

/** Written once, exactly as buyers should see it. Every link is built from it. */
const PHONE_DISPLAY = "+91 73567 23138";
const phoneDigits = PHONE_DISPLAY.replace(/\D/g, "");

/**
 * The public site address comes from one setting, NEXT_PUBLIC_SITE_URL
 * (for example https://www.example.com), set on the host at build time.
 * Without it the build still works, but every page is marked noindex so a
 * preview can never be indexed under the wrong address.
 * TODO(owner): choose the final domain and set NEXT_PUBLIC_SITE_URL.
 */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function normaliseUrl(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL must be an http(s) URL: ${value}`);
  }
  return url.origin;
}

export const site = {
  name: "VEGSOLIX EXPORTS LLP",
  shortName: "Vegsolix Exports",
  tagline: "Fresh from South India",
  description:
    "Vegsolix Exports LLP is a Kerala-based exporter of fresh vegetables, fruits and agricultural produce from South India. We supply importers, wholesalers and distributors in the UAE and other international markets.",
  /** The PDF dates the vegetable wholesale business, not exporting and not the LLP. */
  wholesaleSince: 2004,

  url: configuredUrl ? normaliseUrl(configuredUrl) : "http://localhost:3000",
  /** False until NEXT_PUBLIC_SITE_URL is set: pages are then noindex. */
  indexable: Boolean(configuredUrl),

  contact: {
    phoneDisplay: PHONE_DISPLAY,
    phoneE164: `+${phoneDigits}`,
    phoneHref: `tel:+${phoneDigits}`,
    // TODO(owner): launch blocker. Confirm that this number also takes WhatsApp messages.
    whatsappNumber: phoneDigits,
    email: "vegsolixexports@gmail.com",
  },

  /**
   * Address exactly as the PDF gives it, written once: the footer, the quote
   * page, the map link and the structured data are all built from these fields.
   * No PIN code until the owner confirms it.
   * TODO(owner): the previous site used "8/314A, Thalayolaparambu, Vaikom,
   * Kottayam, Kerala – 686605". Confirm whether the building number,
   * "Vaikom" and the PIN code should be added, and the spelling of "Cylon Kavala".
   */
  address: {
    streetAddress: "Cylon Kavala, Thalayolaparambu",
    locality: "Kottayam",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
  },

  /** Navy from the PDF, for the browser toolbar and the web manifest. Keep in step with --palette-navy. */
  themeColor: "#12315c",
  /** Page background for the web manifest. Keep in step with --palette-white. */
  backgroundColor: "#ffffff",

  logo: {
    // The PDF's logo (480 × 273 px), scaled down without redrawing to the size
    // the site needs: sharp at 3× on the largest (footer) display.
    // TODO(owner): replace with the original logo file (SVG) when available.
    src: "/brand/logo.png",
    width: 320,
    height: 182,
  },
} as const;

const { streetAddress, locality, region, country } = site.address;

/** "Cylon Kavala, Thalayolaparambu, Kottayam, Kerala, India" */
export const fullAddress = [streetAddress, locality, region, country].join(
  ", ",
);

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  fullAddress,
)}`;
