import { links } from "./site";
import { pricing, type Plan } from "./pricing";

/** The /payment page's own offer: 10% off the evaluation when paid within 24 hours (the homepage's is $50 off within 10 minutes). */
export const payment = {
  intro: "Start with a free screening to get clarity. If you complete the comprehensive evaluation payment within 24 hours, you'll receive 10% off.",
  plans: [
    pricing.plans[0],
    {
      id: "evaluation",
      badge: { label: "MOST POPULAR", tone: "primary" },
      name: "Comprehensive ADHD Evaluation",
      icon: "brain",
      price: 577,
      finalPrice: 519.3,
      saveLabel: "SAVE 10%",
      saveNote: "(Save $57.70)",
      discounted: true,
      description: "Get 10% off when you complete the evaluation payment within 24 hours after finishing your free screening.",
      features: pricing.plans[1].features,
      cta: { label: "Get 10% Off My Evaluation", href: links.comprehensive },
      footnote: pricing.plans[1].footnote,
      highlight: true,
    },
    {
      id: "package",
      badge: { label: "For students & professionals", tone: "orange" },
      name: "Evaluation + Accommodation Package",
      icon: "home",
      price: 827,
      finalPrice: 744.3,
      saveLabel: "SAVE 10%",
      saveNote: "(Save $82.70)",
      discounted: true,
      breakdown: "$577 (Evaluation) + $250 (Accommodation Support)",
      description: "Get 10% off when you complete the package payment within 24 hours after finishing your free screening.",
      lead: "Everything in the evaluation, plus:",
      features: pricing.plans[2].features,
      cta: { label: "Book Evaluation + Accommodations", href: links.accommodationCheckout },
      footnote: "",
    },
  ] satisfies Plan[],
  steps: [
    { title: "Take the Free Screening", text: "Complete a quick online assessment at no cost." },
    { title: "Make Payment Within 24 Hours", text: "Complete the evaluation or package payment within 24 hours to get 10% off." },
    { title: "Get Clarity and Support", text: "Receive a detailed evaluation and next-step guidance." },
  ],
};
