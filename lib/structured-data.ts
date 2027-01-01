import { site } from "@/content/site";

/**
 * schema.org Organization built only from confirmed facts: name, logo,
 * contact details and address. No prices, ratings, reviews or founding date
 * (2004 is when the wholesale business started, not the LLP).
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: site.url,
    logo: new URL(site.logo.src, site.url).toString(),
    email: site.contact.email,
    telephone: site.contact.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.contact.phoneE164,
      email: site.contact.email,
    },
  };
}

/** Serialises JSON-LD for a <script> tag; escaping "<" stops it closing the tag early. */
export const jsonLdString = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
