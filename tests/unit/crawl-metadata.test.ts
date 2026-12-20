import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata as homePageMetadata } from "@/app/(marketing)/page";
import { metadata as pricingPageMetadata } from "@/app/(marketing)/pricing/page";
import { metadata as loginMetadata } from "@/app/login/layout";
import { metadata as signupMetadata } from "@/app/signup/layout";
import { metadata as forgotPasswordMetadata } from "@/app/forgot-password/layout";
import { metadata as resetPasswordMetadata } from "@/app/reset-password/layout";
import { metadata as onboardingMetadata } from "@/app/onboarding/layout";
import { metadata as appMetadata } from "@/app/app/layout";
import { metadata as adminMetadata } from "@/app/admin/layout";
import { metadata as billingSuccessMetadata } from "@/app/billing/success/page";
import { metadata as billingCancelMetadata } from "@/app/billing/cancel/page";
import nextConfig from "../../next.config";
import {
  CONNECT_METADATA_BASE,
  CONNECT_SITE_URL,
  NOINDEX_HEADER_SOURCES,
  NOINDEX_ROBOTS,
  NOINDEX_ROBOTS_HEADER,
} from "@/lib/seo-metadata";

const noIndexMetadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

describe("Connect crawl metadata", () => {
  it("pins the live home and pricing SEO metadata to the production origin", () => {
    expect(CONNECT_SITE_URL).toBe("https://connect.kinexisdigital.com");
    expect(CONNECT_METADATA_BASE.toString()).toBe(
      "https://connect.kinexisdigital.com/",
    );
    expect(homePageMetadata).toMatchObject({
      title: {
        absolute:
          "Missed-Call Text-Back for Service Businesses | KINEXIS Connect",
      },
      description:
        "Automatically text customers after unanswered calls, manage two-way replies in one inbox, and track recovered leads with KINEXIS Connect for service businesses.",
      alternates: { canonical: "https://connect.kinexisdigital.com/" },
    });
    expect(homePageMetadata.robots).toBeUndefined();
    expect(pricingPageMetadata).toMatchObject({
      title: { absolute: "Pricing | KINEXIS Connect" },
      description:
        "Compare KINEXIS Connect monthly plans for missed-call follow-up, two-way customer conversations, team inbox tools, and lead analytics.",
      alternates: { canonical: "https://connect.kinexisdigital.com/pricing" },
    });
    expect(pricingPageMetadata.robots).toBeUndefined();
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

  it("emits noindex,nofollow metadata on auth, onboarding, billing, and dashboard routes", () => {
    for (const metadata of [
      loginMetadata,
      signupMetadata,
      forgotPasswordMetadata,
      resetPasswordMetadata,
      onboardingMetadata,
      appMetadata,
      adminMetadata,
      billingSuccessMetadata,
      billingCancelMetadata,
    ]) {
      expect(metadata).toMatchObject(noIndexMetadata);
    }
    expect(NOINDEX_ROBOTS).toMatchObject(noIndexMetadata.robots);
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
        url: "https://connect.kinexisdigital.com",
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: "https://connect.kinexisdigital.com/pricing",
        changeFrequency: "monthly",
        priority: 0.8,
      },
    ]);
  });
});
