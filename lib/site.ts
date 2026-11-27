export const site = {
  name: "Forrest Stanley",
  role: "REALTOR®",
  brokerage: "Palmetto Realtors",
  phoneDisplay: "(843) 229-6213",
  phoneTel: "+18432296213",
  officePhoneDisplay: "(843) 673-9181",
  officePhoneTel: "+18436739181",
  email: "fstanleyhomes@aol.com",
  street: "2600 S. Irby St., Unit A 1021",
  locality: "Florence",
  region: "SC",
  postalCode: "29505",
  listingsUrl:
    "https://www.palmettorealtors.homes/agents/132612-forrest-stanley#agent_active_props",
  brokerageUrl: "https://www.palmettorealtors.homes/",
  logo: "/palmetto-group.webp",
  logoAlt: "Palmetto Group, REALTORS",
  mapUrl:
    "https://maps.google.com/?q=2600+S.+Irby+St.+Unit+A+1021+Florence+SC+29505",
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const nav = [
  { href: site.listingsUrl, label: "Listings" },
  { href: "/buy", label: "Buyers" },
  { href: "/sell", label: "Sellers" },
  { href: "/contact", label: "Contact" },
] as const;

export function agentJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: site.name,
    jobTitle: "REALTOR",
    description:
      "REALTOR and real estate agent in Florence, South Carolina. Helps people buy and sell homes across the Pee Dee.",
    url: siteUrl,
    image: `${siteUrl}/forrest-stanley-portrait.webp`,
    telephone: site.phoneTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: [
      "Florence, SC",
      "Darlington, SC",
      "Hartsville, SC",
      "Effingham, SC",
    ],
    parentOrganization: {
      "@type": "RealEstateAgent",
      name: site.brokerage,
      url: site.brokerageUrl,
      telephone: site.officePhoneTel,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: site.locality,
        addressRegion: site.region,
        postalCode: site.postalCode,
        addressCountry: "US",
      },
    },
    sameAs: [site.listingsUrl],
  };
}
