/**
 * Where the Christmas decorations go. The kit decorates elements that carry a `data-axon` attribute; these rules add the attributes to the
 * page that is on screen, so no section component has to know about the season. Anything that isn't found is simply not decorated.
 */

const visible = (el: Element) => el.getClientRects().length > 0;
/** Pages Next keeps in the document but hides (`<Activity>`) are skipped: only what is on screen counts. */
const all = (root: ParentNode, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(visible);
const first = (root: ParentNode, selector: string) => all(root, selector)[0];

/** Where an element ends on the page, leaving out the entrance animations' temporary offsets (unlike getBoundingClientRect). */
function pageBottom(el: HTMLElement) {
  let y = el.offsetHeight;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
  return y;
}

/** The scene's height above the footer at normal size (see the kit's CSS), and the clear space kept under the content. */
const SCENE_PX = { desktop: 82, phone: 52 };
const CLEAR_PX = { desktop: 10, phone: 5 };

/**
 * The footer's winter scene stands in the empty strip at the end of the page, as large as that strip allows, so it never covers content.
 * Where the strip is too low for it, it is left out.
 */
function fitHills(main: Element, footer: HTMLElement) {
  const top = pageBottom(footer) - footer.offsetHeight;
  const phone = window.innerWidth < 768;
  let end = 0;
  all(main, "h1, h2, h3, h4, p, li, a, button, span, input, address, img, div, article, form").forEach((el) => {
    const bottom = pageBottom(el);
    if (bottom > top + 2 || bottom <= end) return;
    if (footer.contains(el) || el.closest("[aria-hidden='true'], .sr-only, .alp-sticky, .axn-sticky")) return;
    if (el.matches("div, article, form")) {
      // Boxes count when they can be seen as one: a card with rounded corners and its own background.
      const { borderRadius, backgroundColor, backgroundImage } = getComputedStyle(el);
      if (parseFloat(borderRadius) < 4 || (backgroundImage === "none" && /, 0\)$|transparent/.test(backgroundColor))) return;
    }
    // On wide screens the trees and houses are all in the left half; the right half only has the low end of the hills.
    if (!phone && !el.matches("a, button, p, li") && el.getBoundingClientRect().left > window.innerWidth / 2) return;
    end = bottom;
  });
  const scale = Math.min(phone ? 1.3 : 1.6, phone ? (top - end - CLEAR_PX.phone) / SCENE_PX.phone : (top - end - CLEAR_PX.desktop) / SCENE_PX.desktop);
  footer.dataset.axonHills = scale >= 0.4 ? "fit" : "none";
  footer.style.setProperty("--axon-hills", scale.toFixed(2));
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

  /* Light or dark background? Told by the heading: white text means a dark section. The decorations are drawn darker on the light ones. */
  added
    .filter(([el, attribute]) => attribute === "data-axon" && /(-section|^hero)$/.test(el.dataset.axon ?? ""))
    .forEach(([section]) => {
      const heading = section.querySelector("h1, h2, h3") ?? section;
      const [r, g, b] = (getComputedStyle(heading).color.match(/[\d.]+/g) ?? []).map(Number);
      hook(section, r + g + b > 600 ? "dark" : "light", "data-axon-tone");
    });

  const fit = () => footer && fitHills(main, footer);
  fit();
  window.addEventListener("resize", fit);

  return () => {
    window.removeEventListener("resize", fit);
    if (footer) {
      delete footer.dataset.axonHills;
      footer.style.removeProperty("--axon-hills");
    }
    added.forEach(([el, attribute]) => el.removeAttribute(attribute));
  };
}
