"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { addSeasonalHooks } from "./hooks";

/**
 * Christmas decorations on every page (snow, aurora, fairy lights, bells, the snowy footer...), drawn over the site as it is: no content,
 * link, form or script changes. Runs December 1–31 in the visitor's local time; the rest of the year nothing is downloaded.
 *
 * Preview on any date with `?season=christmas`, hide with `?season=off` (kept while the visitor browses, until a full reload).
 * To remove the theme: delete `<SeasonalLayer />` from app/layout.tsx, this folder and public/images/seasonal.
 *
 * The files in public/images/seasonal are the "AXON Christmas kit", changed only where it clashed with this site: started from here instead of by
 * its own home-page-only loader, hooks on every matching section instead of the first, the site's own focus rings and card shadows kept,
 * the calm switch placed after the footer (so "Skip to content" stays the first tab stop), the footer hills no longer clipped, and the
 * Santa hat on the logo's round icon instead of its last letter.
 */
const FROM = "12-01";
const TO = "12-31";
/** Under /images because CloudFront only serves known folders from S3; a new top-level folder in public/ is a 404 on the live site. */
const FILES = "/images/seasonal";
/** Bump after changing the files in public/images/seasonal, so browsers fetch the new ones. */
const VERSION = "3";
/** Same grace period as ScrollEffects: React must finish hydrating before anything touches the server-rendered markup. */
const START_DELAY_MS = 900;
const MAX_TRIES = 10;

declare global {
  interface Window {
    AxonSeasonal?: { start: () => void; destroy: () => void };
  }
}

let forced: string | null | undefined;

function inSeason() {
  forced ??= new URLSearchParams(window.location.search).get("season");
  if (forced === "off") return false;
  if (forced === "christmas") return true;
  const now = new Date();
  const today = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return today >= FROM && today <= TO;
}

let kit: Promise<void> | undefined;

/** Loads the kit's stylesheet and script once per visit. */
function loadKit() {
  kit ??= Promise.all([
    new Promise<void>((resolve, reject) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = `${FILES}/axon-christmas.min.css?v=${VERSION}`;
      css.onload = () => resolve();
      css.onerror = reject;
      document.head.appendChild(css);
    }),
    new Promise<void>((resolve, reject) => {
      const js = document.createElement("script");
      js.src = `${FILES}/axon-christmas.min.js?v=${VERSION}`;
      js.onload = () => resolve();
      js.onerror = reject;
      document.head.appendChild(js);
    }),
  ]).then(() => undefined);
  return kit;
}

export function SeasonalLayer() {
  const pathname = usePathname();

  // Decorate each page after it has settled, and take everything off before the next one.
  useEffect(() => {
    if (!inSeason()) return;
    let stopped = false;
    let timer = 0;
    let tries = 0;
    let removeHooks: (() => void) | null = null;

    const decorate = () => {
      if (stopped) return;
      removeHooks = addSeasonalHooks();
      if (removeHooks) window.AxonSeasonal?.start();
      else if (++tries < MAX_TRIES) timer = window.setTimeout(decorate, 500); // the page is still streaming in
    };
    const whenIdle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(decorate, { timeout: 3000 }) : decorate());
    const schedule = () => {
      timer = window.setTimeout(() => {
        // Decoration only: if the files can't load, the site simply stays undecorated.
        loadKit().then(whenIdle, () => undefined);
      }, START_DELAY_MS);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      window.AxonSeasonal?.destroy();
      removeHooks?.();
    };
  }, [pathname]);

  return null;
}
