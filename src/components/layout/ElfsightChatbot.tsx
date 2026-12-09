"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

/** Landing pages run without the site chat widget. */
const noChatPaths = ["/adhd-assessment-lp", "/online-adhd-evaluation"];

/** Elfsight AI Chatbot (configured in the Elfsight dashboard). Not loaded on the landing pages. */
export function ElfsightChatbot() {
  const path = (usePathname() ?? "").replace(/\/+$/, "");
  if (noChatPaths.includes(path)) return null;
  return (
    <>
      <div className="elfsight-app-d84581a5-e2f3-4536-921c-7904e2ddd968" data-elfsight-app-lazy />
      <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
    </>
  );
}
