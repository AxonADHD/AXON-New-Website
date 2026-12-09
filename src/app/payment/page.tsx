import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import "../home-typography.css";
import { PricingCards, PricingSteps } from "@/components/sections/PricingCards";
import { payment } from "@/content/payment";
import { SeoJsonLd } from "@/components/ui/SeoJsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Axon ADHD Payment Portal | Secure Online Payments",
  description:
    "Axon ADHD Payment portal makes it easy to pay securely for ADHD assessments and services online using your preferred payment method.",
  path: "/payment/",
  absoluteTitle: true,
});

/**
 * Same section as the homepage's "Choose Your Next Step" (the PricingCards component, so the design stays identical), with this
 * page's own offer and heading. `payment-type` is the homepage type scale (home-typography.css) with the h1 sized like its h2.
 */
export default function PaymentPage() {
  return (
    <div className="payment-type">
      <PricingCards
        id="payment-pricing"
        headingAs="h1"
        pageHero
        heading={
          <>
            Complete Your <span className="text-primary">Payment</span>
          </>
        }
        intro={payment.intro}
        plans={payment.plans}
      >
        <PricingSteps steps={payment.steps} />
      </PricingCards>

      <SeoJsonLd path="/payment/" />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Payment", path: "/payment/" },
        ])}
      />
    </div>
  );
}
