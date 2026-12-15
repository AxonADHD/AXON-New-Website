"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { addSeasonalHooks } from "./hooks";

/**
 * Christmas decorations on every page (snow, aurora, fairy lights, bells, the snowy footer...), drawn over the site as it is: no content,
 * link, form or script changes. Runs December 1–31 in the visitor's local time; the rest of the year nothing is downloaded.
 * SeasonalHead decides whether it is the season, shows the first decorations before the page is painted, and loads the files.
 *
 * Preview on any date with `?season=christmas`, hide with `?season=off` (kept while the visitor browses, until a full reload).
 * To remove the theme: delete `<SeasonalHead />` and `<SeasonalLayer />` from app/layout.tsx, this folder and public/images/seasonal.
 *
 * The files in public/images/seasonal are the "AXON Christmas kit", changed only where it clashed with this site: started from here instead of by
 * its own home-page-only loader, hooks on every matching section instead of the first, the site's own focus rings and card shadows kept,
 * the calm switch placed after the footer (so "Skip to content" stays the first tab stop), the footer hills no longer clipped, and the
 * Santa hat on the logo's round icon instead of its last letter.
 */

/** When to look whether the decorations are still there (React replaces markup if it ever has to render a part again). */
const CHECKS_MS = [1000, 3000, 8000];

declare global {
  interface Window {
    AxonSeasonal?: { start: () => void; destroy: () => void };
    /** Set by SeasonalHead in season only; resolves when the kit's stylesheet and script are in. */
    __axonSeason?: Promise<unknown>;
  }
}

/**
 * Whether React has taken over the page's server-rendered markup. Next hydrates the page content separately from (and after) this layout
 * component, and touching it earlier would make React report a mismatch. React marks every element it has adopted.
 */
function hydrated() {
  if (document.readyState === "loading") return false;
  const parts = document.querySelectorAll("main :is(section, article, h1, h2, h3, div, ul, li, p, a, button, img)[class], footer, footer div");
  // Last first: React works from top to bottom, so this usually ends at the first element while it is still busy.
  for (let i = parts.length - 1; i >= 0; i--) {
    const adopted = Object.keys(parts[i]).some((key) => key.startsWith("__reactFiber$"));
    // Article text from WordPress is plain HTML that React never adopts.
    if (!adopted && !parts[i].closest(".axon-article, .axon-faq")) return false;
  }
  return parts.length > 0;
}

export function SeasonalLayer() {
  const pathname = usePathname();

  // Decorate each page as soon as React is done with it, and take everything off before the next one.
  useEffect(() => {
    const files = window.__axonSeason;
    if (!files) return;
    let stopped = false;
    let frame = 0;
    let retry = 0;
    let removeHooks: (() => void) | null = null;
    let checks: number[] = [];

    const decorate = () => {
      if (stopped) return;
      removeHooks = addSeasonalHooks();
      if (!removeHooks) {
        retry = window.setTimeout(decorate, 250); // no content on screen yet
        return;
      }
      window.AxonSeasonal?.start();
      document.documentElement.classList.add("xm-seen");
      checks = CHECKS_MS.map((ms) => window.setTimeout(restoreIfLost, ms));
    };
    const undo = () => {
      checks.forEach((id) => window.clearTimeout(id));
      window.AxonSeasonal?.destroy();
      removeHooks?.();
      removeHooks = null;
    };
    const restoreIfLost = () => {
      // The hooks are all set at once, before the drawing starts: if they are gone, so are the decorations.
      if (stopped || document.querySelector("[data-axon='footer']")) return;
      undo();
      wait();
    };
    const wait = () => {
      if (stopped) return;
      // No time limit on purpose: decorating early would disturb a slow device that is still hydrating. One more frame after the last
      // element is adopted, so React has finished that piece of work.
      frame = requestAnimationFrame(hydrated() ? () => (frame = requestAnimationFrame(decorate)) : wait);
    };
    // Decoration only: if the files can't load, the site simply stays without it.
    files.then(wait, () => undefined);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      undo();
    };
  }, [pathname]);

  return null;
}
