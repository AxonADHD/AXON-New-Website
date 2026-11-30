import { Star } from "lucide-react";
import { testimonialsSection } from "@/content/home";
import type { Review } from "@/content/trust";
import { Container } from "@/components/ui/Container";
import { TestimonialFan } from "./TestimonialFan";

/** Home page reviews: a pill and heading over the fanned card carousel, filled with the site's Google reviews. */
export function HomeTestimonials({ reviews }: { reviews: Review[] }) {
  const { eyebrow, title, subtitle } = testimonialsSection;
  const items = reviews.map((r) => ({ quote: r.text, name: r.name, role: "Google review" }));
  return (
    <section
      id="Testimonials"
      className="relative isolate scroll-mt-[var(--header-offset)] overflow-hidden bg-[linear-gradient(108deg,#dfeaf4_19.84%,hsla(0,0%,100%,0.2)_62.33%)] section-py"
      aria-labelledby="testimonials-title"
    >
      <Container>
        <div className="mx-auto max-w-[900px] text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#7FAEEB] bg-[#EEF5FF] px-5 py-2 text-[15px] font-semibold text-[#1F6FE0] sm:text-[16px]">
            <Star aria-hidden className="size-[18px] fill-current" />
            {eyebrow}
          </p>
          <h2 id="testimonials-title" className="type-h2 mt-4 text-balance text-navy">
            {title}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.7] text-pretty text-body sm:text-[20px]">{subtitle}</p>
        </div>
        <TestimonialFan items={items} look="glass" autoPlayMs={6000} />
      </Container>
    </section>
  );
}
