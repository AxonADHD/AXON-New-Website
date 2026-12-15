"use client";

import { useEffect } from "react";
import { bookingLinkPrefix } from "@/content/adhd-assessment-lp";
import { links } from "@/content/site";

/** Every part of this page that has links to the booking portal (the state map card and the FAQ sit outside `.alp`). */
const AREAS = ".alp-lp-header, .alp, #alp-states, #alp-faq";

const KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gad_campaignid",
  "msclkid",
  "fbclid",
  "utm_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/**
 * Carries the ad click ID and campaign tags from this page's URL onto every link to the booking portal (evaluation and free screening). Tags found on the page URL
 * override the default utm_* values on the buttons; an organic visit keeps the defaults.
 */
export function BookingLinkTagger() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const found = KEYS.flatMap((k) => {
      const v = params.get(k);
      return v ? [[k, v] as const] : [];
    });
    if (!found.length) return;
    document.querySelectorAll<HTMLAnchorElement>(`:is(${AREAS}) :is(a[href^="${bookingLinkPrefix}"], a[href^="${links.freeScreening}"])`).forEach((a) => {
      const u = new URL(a.href);
      found.forEach(([k, v]) => u.searchParams.set(k, v));
      a.href = u.toString();
    });
  }, []);
  return null;
}
