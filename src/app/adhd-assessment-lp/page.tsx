import { AlpHeader } from "@/components/sections/adhd-assessment-lp/AlpHeader";
import { BookingLinkTagger } from "@/components/sections/adhd-assessment-lp/BookingLinkTagger";
import {
  Compare,
  EvalHero,
  FinalCta,
  HowItWorks,
  Pricing,
  Specialist,
  StatesCovered,
  StickyBookingBar,
} from "@/components/sections/adhd-assessment-lp/AlpSections";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { StateCoverage } from "@/components/sections/CoverageContact";
import { TestimonialArc } from "@/components/sections/TestimonialArc";
import { LpFooter } from "@/components/layout/LpFooter";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { bookingHref, faqs, onlineEval } from "@/content/adhd-assessment-lp";
import { reviews as homeReviews } from "@/content/trust";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import "./adhd-assessment-lp.css";

export const metadata = pageMetadata({
  title: onlineEval.title,
  description: onlineEval.description,
  path: onlineEval.path,
  // Paid-traffic landing page that duplicates /online-adhd-evaluation/ (same title and description): keep it out of the index.
  robots: { index: false, follow: true },
});

/** ADHD assessment landing page: hero + pricing card, stats, steps, comparison, pricing, specialist, reviews, coverage, FAQ, closing CTA. Self-contained; shares nothing with /online-adhd-evaluation. */
export default function AdhdAssessmentLpPage() {
  return (
    <>
      <AlpHeader />
      <div className="alp">
        <EvalHero />
        <HowItWorks />
        <Compare />
        <Pricing />
        <Specialist />
      </div>
      {/* Identical to the home page Google Reviews section: same component, heading, review photos and rating. Outside `.alp` so the landing-page CSS can't restyle it. */}
      <div id="alp-reviews">
        <TestimonialArc
          title="4.9 out of 5"
          titleAccent="from 100+ reviews"
          reviews={homeReviews}
          rating={{ score: 4.9, outOf: 5, count: "100+" }}
        />
      </div>
      {/* Coverage: this page's state list beside the homepage Contact-section map (StateCoverage). The map card sits outside `.alp` so the landing-page CSS can't restyle it. */}
      <section id="alp-states" className="alp-cov">
        <div className="alp-cov__grid">
          <div className="alp alp-cov__left">
            <StatesCovered />
          </div>
          <div className="alp-cov__map">
            <StateCoverage />
          </div>
        </div>
      </section>
      {/* Universities-page FAQ design (shared "split" layout) with this page's own questions; outside `.alp` so the landing-page CSS can't restyle it. The page's JSON-LD below already covers the schema. */}
      <div id="alp-faq">
        <FAQAccordion
          variant="split"
          faqs={faqs}
          title="Before you book"
          accent="book"
          withSchema={false}
          aside={{
            title: "Still have a question?",
            titleClassName: "max-w-none text-[clamp(24px,2.2vw,30px)] leading-[1.15]",
            children: (
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href={onlineEval.phoneHref} variant="outline" size="md">
                  Call +1 {onlineEval.phone}
                </ButtonLink>
                <ButtonLink href={bookingHref("faq-cta")} size="md">
                  Book Your Evaluation
                </ButtonLink>
              </div>
            ),
          }}
        />
      </div>
      <div className="alp">
        <FinalCta />
        <StickyBookingBar />
        <BookingLinkTagger />
        <JsonLd data={faqJsonLd(faqs)} />
        <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "ADHD Assessment", path: onlineEval.path }])} />
      </div>
      <LpFooter />
    </>
  );
}
