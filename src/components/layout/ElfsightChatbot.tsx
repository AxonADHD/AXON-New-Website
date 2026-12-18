"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/** Landing pages run without the site chat widget. */
const noChatPaths = ["/adhd-assessment-lp", "/online-adhd-evaluation"];

/** The widget is heavy, so it waits for the visitor's first interaction, or this long without one. */
const IDLE_LOAD_MS = 8000;
const wakeEvents = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

/**
 * Compact chat window (Elfsight's default is 420x680). The window sits in a shadow root, out of reach of the site's CSS,
 * so this is added inside it. Only the normal size changes: the expanded view and full-screen phone view stay as they are.
 */
const COMPACT_CSS = `@media (min-width: 481px) {
  .es-window-container:has([aria-label="Expand"]) { width: 360px !important; height: 540px !important; }
}`;

/** Adds COMPACT_CSS to each Elfsight shadow root under `portal` that does not have it yet. */
function compactChat(portal: Element) {
  for (const { shadowRoot } of portal.children) {
    if (!shadowRoot || shadowRoot.querySelector("[data-axon-chat]")) continue;
    const style = document.createElement("style");
    style.dataset.axonChat = "";
    style.textContent = COMPACT_CSS;
    shadowRoot.append(style);
  }
}

/** Elfsight AI Chatbot (configured in the Elfsight dashboard). Not loaded on the landing pages. */
export function ElfsightChatbot() {
  const path = (usePathname() ?? "").replace(/\/+$/, "");
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    if (wanted) return;
    const load = () => setWanted(true);
    const timer = window.setTimeout(load, IDLE_LOAD_MS);
    wakeEvents.forEach((name) => window.addEventListener(name, load, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      wakeEvents.forEach((name) => window.removeEventListener(name, load));
    };
  }, [wanted]);

  const active = wanted && !noChatPaths.includes(path);

  useEffect(() => {
    if (!active) return;
    // Elfsight adds its portals straight to <body>, and the window inside one only when the chat is opened.
    const seen = new WeakSet<Element>();
    const inPortal = new MutationObserver((records) => records.forEach((r) => compactChat(r.target as Element)));
    const scan = () =>
      document.querySelectorAll("body > .es-portal-root").forEach((portal) => {
        if (seen.has(portal)) return;
        seen.add(portal);
        compactChat(portal);
        inPortal.observe(portal, { childList: true });
      });
    const inBody = new MutationObserver(scan);
    inBody.observe(document.body, { childList: true });
    scan();
    return () => {
      inBody.disconnect();
      inPortal.disconnect();
    };
  }, [active]);

  if (!active) return null;
  return (
    <>
      <div className="elfsight-app-d84581a5-e2f3-4536-921c-7904e2ddd968" data-elfsight-app-lazy />
      <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
    </>
  );
}
