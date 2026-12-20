import type { MetadataRoute } from "next";

const SITE_URL = "https://connect.kinexisdigital.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/login",
        "/signup",
        "/forgot-password",
        "/reset-password",
        "/auth/",
        "/onboarding",
        "/onboarding/",
        "/billing/",
        "/app",
        "/app/",
        "/admin",
        "/admin/",
      ],
      // APIs are not HTML documents Google should index. Auth, onboarding,
      // billing, and dashboard pages stay crawlable so Googlebot can read
      // their noindex directives and drop them from search results.
      disallow: ["/api/"],
    },
    host: SITE_URL,
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
