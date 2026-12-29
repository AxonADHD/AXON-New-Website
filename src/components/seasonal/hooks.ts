/**
 * Where the seasonal (New Year) decorations go. The kit (public/images/seasonal) looks for `data-axon` attributes, and for the home page's
 * sections by their heading ids; these rules add the attributes to the page that is on screen, so no section component has to know about
 * the season. Anything that isn't found is simply not decorated.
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
const SCENE_PX = { desktop: 82, phone: 66 };
const CLEAR_PX = { desktop: 10, phone: 5 };

/**
 * How much empty strip there is at the end of the page, above the footer, so the footer's skyline (`--axon-hills`, read by the kit's CSS)
 * rises only into free space and never covers content. Where the strip is too low, `data-axon-hills="none"`.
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
    // On wide screens the tall part of the scene is in the left half; the right half stays low.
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
   * No "hero" hook: the kit's year balloons and countdown are made for the home page's dark video hero, which it finds by itself
   * (#hero-title). On the light heroes of the other pages they would touch the review row.
   */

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
