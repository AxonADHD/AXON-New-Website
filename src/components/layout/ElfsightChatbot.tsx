"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";

/** Landing pages run without the site chat widget. */
const noChatPaths = ["/adhd-assessment-lp", "/online-adhd-evaluation"];

/** The widget is heavy, so it waits for the visitor's first interaction, or this long without one. */
const IDLE_LOAD_MS = 8000;
const wakeEvents = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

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

  if (!wanted || noChatPaths.includes(path)) return null;
  return (
    <>
      <div className="elfsight-app-d84581a5-e2f3-4536-921c-7904e2ddd968" data-elfsight-app-lazy />
      <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
    </>
  );
}
