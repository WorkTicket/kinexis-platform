import { JsonLd } from "@/components/seo/JsonLd";
import { pricingJsonLd } from "@/lib/structured-data";
import PricingClient from "./pricing-client";

export { pricingPageMetadata as metadata } from "@/lib/seo-metadata";

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingJsonLd} />
      <PricingClient />
    </>
  );
}
