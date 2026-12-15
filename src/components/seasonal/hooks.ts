/**
 * Where the Christmas decorations go. The kit decorates elements that carry a `data-axon` attribute; these rules add the attributes to the
 * page that is on screen, so no section component has to know about the season. Anything that isn't found is simply not decorated.
 */

const visible = (el: Element) => el.getClientRects().length > 0;
/** Pages Next keeps in the document but hides (`<Activity>`) are skipped: only what is on screen counts. */
const all = (root: ParentNode, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(visible);
const first = (root: ParentNode, selector: string) => all(root, selector)[0];

/** The footer's hills stand over the end of the page: full size, small, or left out, depending on the free space under the last content. */
function fitHills(main: Element, footer: HTMLElement) {
  const top = footer.getBoundingClientRect().top;
  let end = -Infinity;
  all(main, "h1, h2, h3, h4, p, li, a, button, span, input, address").forEach((el) => {
    if (footer.contains(el) || el.closest("[aria-hidden='true'], .sr-only, .alp-sticky, .axn-sticky")) return;
    const { bottom } = el.getBoundingClientRect();
    if (bottom <= top + 2 && bottom > end) end = bottom;
  });
  const room = top - end;
  footer.dataset.axonHills = room >= (window.innerWidth < 768 ? 72 : 95) ? "full" : room >= 44 ? "small" : "none";
}

/** Adds the attributes to the current page and returns a function that takes them all off again (null: no page content yet). */
export function addSeasonalHooks() {
  const main = document.querySelector("main");
  if (!main || !first(main, "section, article")) return null;

  const added: Array<[HTMLElement, string]> = [];
  const hook = (el: HTMLElement | undefined, value: string, attribute = "data-axon") => {
    if (!el || el.hasAttribute(attribute)) return;
    el.setAttribute(attribute, value);
    added.push([el, attribute]);
  };

  /* Header and footer. The landing pages have their own, inside <main>; the site-wide ones are hidden there. */
  hook(first(document, "header a:has(> img)"), "logo");
  const footer = first(document, "footer");
  hook(footer, "footer");
  hook(footer?.lastElementChild as HTMLElement | undefined, "footer-bottom");

  /* Cards and banners */
  hook(first(main, ".form-3d"), "contact-card");
  const plans = all(main, "article[aria-labelledby^='plan-']");
  plans.forEach((card) => hook(card, "plan-card"));
  hook(plans[0], "plan-first", "data-axon-bell");
  if (plans.length > 1) hook(plans[plans.length - 1], "plan-last", "data-axon-bell");
  hook(first(main, ".journey-card"), "journey");
  const support = all(main, "section[aria-labelledby='services-title'] article");
  support.forEach((card) => hook(card, "support-card"));
  hook(support[0], "support", "data-axon-bell");
  all(main, "section[aria-labelledby='blogs-title'] article, section[aria-label='Blog articles'] article").forEach((card) => hook(card, "blog-card"));
  all(main, "div:has(> h3 > button[aria-expanded])").forEach((item) => hook(item, "faq-item"));

  /* Sections: the first one is the page's hero, the rest are matched by what they contain, or alternate between the two bough styles. */
  const sections = all(main, "section").filter((s) => !s.parentElement?.closest("section, article"));
  let side = 0;
  sections.forEach((section, i) => {
    const position = getComputedStyle(section).position;
    // The kit makes sections `position: relative`; a pinned one has to stay as it is.
    if (position !== "static" && position !== "relative") return;
    const has = (selector: string) => section.matches(selector) || !!section.querySelector(selector);
    if (i === 0 && has("h1")) hook(section, "hero");
    else if (has("#final-cta-title")) hook(section, "cta-banner");
    else if (has("[data-axon='plan-card']")) hook(section, "plans-section");
    else if (has("[aria-labelledby='blogs-title']")) hook(section, "blog-section");
    else if (has("[data-axon='faq-item']")) hook(section, "faq-section");
    else if (has("[aria-roledescription='carousel'], [aria-labelledby='testimonials-title']")) hook(section, "testimonials-section");
    else if (section.matches("[data-no-fx]:not([class])")) hook(section.firstElementChild as HTMLElement, "clarity-banner"); // full-width gradient banner
    else if (section.offsetHeight > 240) hook(section, side++ % 2 ? "journey-section" : "support-section");
  });

  const fit = () => footer && fitHills(main, footer);
  fit();
  window.addEventListener("resize", fit);

  return () => {
    window.removeEventListener("resize", fit);
    if (footer) delete footer.dataset.axonHills;
    added.forEach(([el, attribute]) => el.removeAttribute(attribute));
  };
}
