import type { Metadata } from "next";

export const CONNECT_SITE_URL = "https://connect.kinexisdigital.com";
export const CONNECT_METADATA_BASE = new URL(CONNECT_SITE_URL);

/** Keep auth, onboarding, billing, and dashboard URLs out of search results. */
export const NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export const NOINDEX_ROBOTS_HEADER = {
  key: "X-Robots-Tag",
  value: "noindex, nofollow",
} as const;

/**
 * HTML and API paths that must stay crawlable so Googlebot can read noindex.
 * `/api/` remains disallowed in robots.txt; the header still covers direct hits.
 */
export const NOINDEX_HEADER_SOURCES = [
  "/login",
  "/login/:path*",
  "/signup",
  "/signup/:path*",
  "/forgot-password",
  "/forgot-password/:path*",
  "/reset-password",
  "/reset-password/:path*",
  "/onboarding",
  "/onboarding/:path*",
  "/auth/:path*",
  "/billing/:path*",
  "/app",
  "/app/:path*",
  "/admin",
  "/admin/:path*",
  "/api/:path*",
] as const;

export const homePageMetadata: Metadata = {
  title: {
    absolute: "Missed-Call Text-Back for Service Businesses | KINEXIS Connect",
  },
  description:
    "Automatically text customers after unanswered calls, manage two-way replies in one inbox, and track recovered leads with KINEXIS Connect for service businesses.",
  alternates: {
    canonical: `${CONNECT_SITE_URL}/`,
  },
};

export const pricingPageMetadata: Metadata = {
  title: {
    absolute: "Pricing | KINEXIS Connect",
  },
  description:
    "Compare KINEXIS Connect monthly plans for missed-call follow-up, two-way customer conversations, team inbox tools, and lead analytics.",
  alternates: {
    canonical: `${CONNECT_SITE_URL}/pricing`,
  },
};
