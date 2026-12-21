import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata as homePageMetadata } from "@/app/(marketing)/page";
import { metadata as pricingPageMetadata } from "@/app/(marketing)/pricing/page";
import { metadata as loginMetadata } from "@/app/login/layout";
import { metadata as signupMetadata } from "@/app/signup/layout";
import nextConfig from "../../next.config";
import {
  CONNECT_METADATA_BASE,
  CONNECT_SITE_URL,
  HOME_PAGE_TITLE,
  NOINDEX_HEADER_SOURCES,
  NOINDEX_ROBOTS_HEADER,
} from "@/lib/seo-metadata";
import {
  homeJsonLd,
  pricingJsonLd,
} from "@/lib/structured-data";

describe("Connect crawl metadata", () => {
  it("pins the live home and pricing SEO metadata to the production origin", () => {
    expect(CONNECT_SITE_URL).toBe("https://connect.kinexisdigital.com");
    expect(CONNECT_METADATA_BASE.toString()).toBe(
      "https://connect.kinexisdigital.com/",
    );
    expect(HOME_PAGE_TITLE.length).toBeLessThanOrEqual(60);
    expect(homePageMetadata).toMatchObject({
      title: {
        absolute: HOME_PAGE_TITLE,
      },
      description:
        "Automatically text customers after unanswered calls, manage two-way replies in one inbox, and track recovered leads with KINEXIS Connect for service businesses.",
      alternates: { canonical: "https://connect.kinexisdigital.com/" },
      openGraph: {
        type: "website",
        url: "https://connect.kinexisdigital.com/",
      },
    });
    expect(homePageMetadata.robots).toBeUndefined();
    expect(pricingPageMetadata).toMatchObject({
      title: { absolute: "Pricing | KINEXIS Connect" },
      description:
        "Compare KINEXIS Connect monthly plans for missed-call follow-up, two-way customer conversations, team inbox tools, and lead analytics.",
      alternates: { canonical: "https://connect.kinexisdigital.com/pricing" },
      openGraph: {
        type: "website",
        url: "https://connect.kinexisdigital.com/pricing",
      },
    });
    expect(pricingPageMetadata.robots).toBeUndefined();
  });

  it("adds website Open Graph tags on login and signup without HTML robots metadata", () => {
    expect(loginMetadata).toMatchObject({
      openGraph: {
        type: "website",
        url: "https://connect.kinexisdigital.com/login",
      },
    });
    expect(signupMetadata).toMatchObject({
      openGraph: {
        type: "website",
        url: "https://connect.kinexisdigital.com/signup",
      },
    });
    expect(loginMetadata.robots).toBeUndefined();
    expect(signupMetadata.robots).toBeUndefined();
  });

  it("lets Googlebot crawl auth and private HTML routes while keeping APIs disallowed", () => {
    const result = robots();
    expect(result).toEqual({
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
        disallow: ["/api/"],
      },
      host: "https://connect.kinexisdigital.com",
      sitemap: "https://connect.kinexisdigital.com/sitemap.xml",
    });
    expect(result.rules).not.toEqual(
      expect.objectContaining({
        disallow: expect.arrayContaining(["/login", "/signup"]),
      }),
    );
  });

  it("sets X-Robots-Tag noindex headers on non-public Connect routes", async () => {
    const headers = await nextConfig.headers?.();
    expect(headers).toEqual(
      NOINDEX_HEADER_SOURCES.map((source) => ({
        source,
        headers: [NOINDEX_ROBOTS_HEADER],
      })),
    );
    expect(NOINDEX_HEADER_SOURCES).toEqual(
      expect.arrayContaining(["/login", "/signup", "/app", "/admin"]),
    );
    expect(NOINDEX_ROBOTS_HEADER).toEqual({
      key: "X-Robots-Tag",
      value: "noindex, nofollow",
    });
  });

  it("keeps only indexable marketing URLs in the sitemap", () => {
    expect(sitemap()).toEqual([
      {
        url: "https://connect.kinexisdigital.com/",
        lastModified: "2026-12-20",
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: "https://connect.kinexisdigital.com/pricing",
        lastModified: "2026-12-20",
        changeFrequency: "monthly",
        priority: 0.8,
      },
    ]);
  });

  it("publishes Organization, WebSite, and SoftwareApplication JSON-LD", () => {
    const homeTypes = homeJsonLd["@graph"].map((node) => node["@type"]);
    const pricingApp = pricingJsonLd["@graph"].find(
      (node) => node["@type"] === "SoftwareApplication",
    );
    expect(homeTypes).toEqual([
      "Organization",
      "WebSite",
      "SoftwareApplication",
    ]);
    expect(homeJsonLd["@graph"][0]).toMatchObject({
      name: "Kinexis Digital",
      url: "https://www.kinexisdigital.com/",
    });
    expect(homeJsonLd["@graph"][1]).toMatchObject({
      url: "https://connect.kinexisdigital.com/",
    });
    expect(homeJsonLd["@graph"][2]).toMatchObject({
      name: "KINEXIS Connect",
      applicationCategory: "BusinessApplication",
    });
    expect(pricingApp).toMatchObject({
      applicationCategory: "BusinessApplication",
    });
    expect(pricingApp && "offers" in pricingApp ? pricingApp.offers : []).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: "Starter", price: "49.00" }),
        expect.objectContaining({ name: "Professional", price: "99.00" }),
        expect.objectContaining({ name: "Premium", price: "149.00" }),
      ]),
    );
    expect(JSON.stringify(homeJsonLd)).not.toMatch(
      /ProfessionalService|AggregateRating|HowTo|Founder|facebook\.com\/\d+/,
    );
    expect(JSON.stringify(pricingJsonLd)).not.toMatch(
      /ProfessionalService|AggregateRating|HowTo|Founder|facebook\.com\/\d+/,
    );
  });

  it("summarizes KINEXIS Connect in llms.txt", () => {
    const llms = readFileSync(resolve(process.cwd(), "public/llms.txt"), "utf8");
    expect(llms).toContain("KINEXIS Connect");
    expect(llms).toContain("https://connect.kinexisdigital.com/pricing");
    expect(llms).toContain("hello@kinexisdigital.com");
    expect(llms).toContain("(307) 500-3371");
    expect(llms).not.toContain("Founder");
  });
});
