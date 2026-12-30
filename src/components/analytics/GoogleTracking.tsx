import Script from "next/script";

const GA_ID = "G-4NYJKSBPFT";
const ADS_ID = "AW-10872032225";
/**
 * Google Tag Manager container. It shares the dataLayer, gtag() and gtag('js') set up below, so only its loader is added (Google's
 * snippet would repeat that setup). Version 1 is empty: if GA4 or Google Ads tags are ever added to it, remove the matching
 * gtag('config') line below first, or every page view and conversion is counted twice.
 */
const GTM_ID = "GTM-P3TSXDQQ";
/** Visitors keep the same GA4/Ads identity when they go from the website to the booking portal (the portal has its own Google tag). */
const LINKED_DOMAINS = ["axonadhd.com", "prp.axondigitalhealth.ai"];

// Runs once per full page load. Page views for in-app navigation come from GA4's Enhanced measurement
// ("page changes based on browser history events"), so none are sent from code: that would count them twice.
const SETUP = `
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
// Before the config calls: settings only apply to the configs that come after them.
gtag('set', 'linker', { domains: ${JSON.stringify(LINKED_DOMAINS)}, accept_incoming: true });
gtag('config', '${GA_ID}');
gtag('config', '${ADS_ID}');

// Keep Google Ads click IDs for 90 days and pass them to the AXON booking portal.
(function () {
  var clickParams = ['gclid', 'gbraid', 'wbraid'];
  var storageKey = 'axon_google_ads_click_ids';
  var expiryTime = 90 * 24 * 60 * 60 * 1000;

  function readSaved() {
    try {
      var data = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (data.expiry && Date.now() <= data.expiry) return data;
      localStorage.removeItem(storageKey);
    } catch (e) {}
    return {};
  }

  var urlParams = new URLSearchParams(window.location.search);
  var saved = readSaved();
  var fromAd = false;
  clickParams.forEach(function (param) {
    var value = urlParams.get(param);
    if (value) { saved[param] = value; fromAd = true; }
  });
  // The 90 days start at the ad click; later visits do not extend them.
  if (fromAd) {
    saved.expiry = Date.now() + expiryTime;
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch (e) { console.warn('Click ID storage unavailable'); }
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;
    var destination;
    try { destination = new URL(link.href); } catch (e) { return; }
    if (destination.hostname !== 'prp.axondigitalhealth.ai') return;

    var data = readSaved();
    clickParams.forEach(function (param) {
      if (data[param]) destination.searchParams.set(param, data[param]);
    });
    link.href = destination.toString();
  }, true);
})();
`;

/** Google Analytics 4, Google Ads and the Tag Manager container. Production builds only, so local development is not counted. */
export function GoogleTracking() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <>
      <Script id="google-tracking" strategy="afterInteractive">
        {SETUP}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
    </>
  );
}
