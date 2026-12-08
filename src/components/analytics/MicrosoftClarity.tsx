import Script from "next/script";

/** Microsoft Clarity (the snippet from the Clarity dashboard). Production builds only, so local development is not recorded. */
export function MicrosoftClarity() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "vna7e73haf");
      `}
    </Script>
  );
}
