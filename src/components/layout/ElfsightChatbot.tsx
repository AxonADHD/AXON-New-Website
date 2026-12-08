import Script from "next/script";

/** Elfsight AI Chatbot (configured in the Elfsight dashboard). */
export function ElfsightChatbot() {
  return (
    <>
      <div className="elfsight-app-d84581a5-e2f3-4536-921c-7904e2ddd968" data-elfsight-app-lazy />
      <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
    </>
  );
}
