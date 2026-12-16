/**
 * Where the Christmas decorations go. The kit (public/images/seasonal) looks for `data-axon` and `data-xm-*` attributes; these rules add them
 * to the page that is on screen, so no section component has to know about the season. Anything that isn't found is simply not decorated.
 */

const visible = (el: Element) => el.getClientRects().length > 0;
/** Pages Next keeps in the document but hides (`<Activity>`) are skipped: only what is on screen counts. */
const all = (root: ParentNode, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(visible);
const first = (root: ParentNode, selector: string) => all(root, selector)[0];

/** Headings of the sections the kit dresses by itself. */
const KIT_SECTIONS = ["symptoms", "services", "journey", "pricing", "myth", "see-you", "why", "trust", "testimonials", "blogs", "final-cta", "faq"].map((name) => `${name}-title`);

/** Where an element ends on the page, leaving out the entrance animations' temporary offsets (unlike getBoundingClientRect). */
function pageBottom(el: HTMLElement) {
  let y = el.offsetHeight;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
  return y;
}

/** The scene's height above the footer at normal size (see the kit's CSS), and the clear space kept under the content. */
const SCENE_PX = { desktop: 82, phone: 66 };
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

  /* Cards the kit looks for on any page */
  hook(first(main, ".form-3d"), "contact-card");
  all(main, "section[aria-label='Blog articles'] article").forEach((card) => hook(card, "blog-card"));

  /*
   * Sections. The first one is the page's hero. The kit itself dresses the sections it knows by their heading's id (all of the home page, and
   * the shared blog, FAQ and testimonial sections); every other section gets one of the kit's dressings here, in turn, through its
   * `data-xm-*` attributes.
   */
  const dressings = [{ boughs: "left" }, { drift: "true" }, { boughs: "right" }];
  let turn = 0;
  all(main, "section")
    .filter((s) => !s.parentElement?.closest("section, article"))
    .forEach((section, i, sections) => {
      if (i === 0 && section.querySelector("h1")) return hook(section, "hero");
      if (KIT_SECTIONS.some((id) => section.querySelector(`#${id}`))) return;
      const position = getComputedStyle(section).position;
      // The kit makes sections `position: relative`; a pinned one has to stay as it is. Short strips and the
      // text cards of the legal pages are left plain.
      if ((position !== "static" && position !== "relative") || section.offsetHeight < 240 || section.offsetWidth < main.clientWidth * 0.95) return;

      const heading = first(section, "h2");
      const [r, g, b] = (getComputedStyle(heading ?? section).color.match(/[\d.]+/g) ?? []).map(Number);
      if (r + g + b > 600) {
        // White text: a dark banner. Its own background may be on an inner box.
        const banner = section.matches("[data-no-fx]:not([class])") ? (section.firstElementChild as HTMLElement) : section;
        return hook(banner, "top-right", "data-xm-sky");
      }
      hook(section, "", "data-xm-winter");
      hook(section, "false", "data-xm-winter-wash"); // the section keeps its own background
      hook(section, "0.5", "data-xm-winter-snow");
      // The last section never gets the trees: the footer's winter scene starts right below it.
      const dressing = i === sections.length - 1 ? dressings[2] : dressings[turn++ % dressings.length];
      Object.entries(dressing).forEach(([option, value]) => hook(section, value, `data-xm-winter-${option}`));

      // Holly above the heading, where nothing else stands there.
      if (heading && getComputedStyle(heading).textAlign === "center" && !heading.previousElementSibling && heading.getBoundingClientRect().top - section.getBoundingClientRect().top >= 44)
        hook(heading, "", "data-xm-title");
      all(section, "div.group.isolate").forEach((card) => {
        hook(card, "", "data-xm-charm");
        hook(card, "false", "data-xm-charm-piece"); // the ribbon only: a charm could land on the card's text
      });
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
