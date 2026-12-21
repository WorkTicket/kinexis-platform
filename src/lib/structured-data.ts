import { CONNECT_SITE_URL } from "@/lib/seo-metadata";

export const KINEXIS_ORG_ID = "https://www.kinexisdigital.com/#org";
export const CONNECT_WEBSITE_ID = `${CONNECT_SITE_URL}/#website`;
export const CONNECT_APP_ID = `${CONNECT_SITE_URL}/#software`;

export const kinexisOrganization = {
  "@type": "Organization",
  "@id": KINEXIS_ORG_ID,
  name: "Kinexis Digital",
  url: "https://www.kinexisdigital.com/",
  logo: {
    "@type": "ImageObject",
    url: "https://www.kinexisdigital.com/favicon-512.webp",
    width: 512,
    height: 512,
  },
  email: "hello@kinexisdigital.com",
  telephone: "+13075003371",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+13075003371",
      email: "hello@kinexisdigital.com",
      contactType: "customer support",
      areaServed: "US",
      availableLanguage: ["English", "Spanish"],
    },
  ],
  sameAs: [
    "https://www.youtube.com/@KinexisDigital",
    "https://www.trustpilot.com/review/kinexisdigital.com",
  ],
} as const;

export const connectWebSite = {
  "@type": "WebSite",
  "@id": CONNECT_WEBSITE_ID,
  url: `${CONNECT_SITE_URL}/`,
  name: "KINEXIS Connect",
  description:
    "Missed-call text-back software for service businesses. Automatically follow up when you cannot answer and keep customer replies in one inbox.",
  inLanguage: "en-US",
  publisher: { "@id": KINEXIS_ORG_ID },
} as const;

const softwareApplicationBase = {
  "@type": "SoftwareApplication",
  "@id": CONNECT_APP_ID,
  name: "KINEXIS Connect",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${CONNECT_SITE_URL}/`,
  description:
    "Automatically text customers after unanswered calls, manage two-way replies in one inbox, and track recovered leads.",
  publisher: { "@id": KINEXIS_ORG_ID },
  provider: { "@id": KINEXIS_ORG_ID },
} as const;

export const connectSoftwareApplication = softwareApplicationBase;

export const connectPricingOffers = [
  {
    "@type": "Offer",
    name: "Starter",
    price: "49.00",
    priceCurrency: "USD",
    url: `${CONNECT_SITE_URL}/pricing`,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "49.00",
      priceCurrency: "USD",
      billingDuration: "P1M",
    },
  },
  {
    "@type": "Offer",
    name: "Professional",
    price: "99.00",
    priceCurrency: "USD",
    url: `${CONNECT_SITE_URL}/pricing`,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "99.00",
      priceCurrency: "USD",
      billingDuration: "P1M",
    },
  },
  {
    "@type": "Offer",
    name: "Premium",
    price: "149.00",
    priceCurrency: "USD",
    url: `${CONNECT_SITE_URL}/pricing`,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "149.00",
      priceCurrency: "USD",
      billingDuration: "P1M",
    },
  },
] as const;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [kinexisOrganization, connectWebSite, connectSoftwareApplication],
};

export const pricingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    kinexisOrganization,
    connectWebSite,
    {
      ...softwareApplicationBase,
      offers: connectPricingOffers,
    },
  ],
};
