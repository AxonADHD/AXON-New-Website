/**
 * First half of the Christmas theme: runs while the HTML is still being read, before anything is painted. In season it
 *  1. shows the Santa hat (and snow on the home page's dark hero) straight away, as plain CSS in <head> (React's own markup is not touched, so hydration is unaffected);
 *  2. starts downloading the kit, so it is ready by the time SeasonalLayer may decorate the page. The kit's `xm-on` class then retires 1.
 * Out of season it does nothing and downloads nothing.
 */
const FROM = "12-01";
const TO = "12-31";
/** Under /images because CloudFront only serves known folders from S3; a new top-level folder in public/ is a 404 on the live site. */
const FILES = "/images/seasonal/axon-christmas.min";
/** Bump after changing the files in public/images/seasonal, so browsers fetch the new ones. */
const VERSION = "11";

/** The kit's hat (same artwork, size and place on the logo's round icon), so nothing jumps when the kit's own takes over. */
const hat = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 40'><path d='M8 30C12 16 22 6 34 6c5 0 8 3 9 7-3-1.6-6-.6-7.4 2.4-2 4.4-1.6 9.6.4 14.6Z' fill='#d6283b' stroke='#5a1018'/><path d='M24 10c-5 4-9 11-10.6 19h5C20 21 22 15 26 11Z' fill='#fff' opacity='.2'/><rect x='4' y='26' width='34' height='9' rx='4.5' fill='#f3fbff'/><circle cx='42' cy='14' r='4.6' fill='#f3fbff'/></svg>",
);
const flake = (x: number, y: number, r: number, alpha: number) => `radial-gradient(circle at ${x}px ${y}px,rgba(255,255,255,${alpha}) ${r}px,transparent ${r + 0.6}px)`;
const snow = [flake(30, 40, 1.6, 0.9), flake(120, 150, 2.4, 0.8), flake(210, 80, 1.2, 0.7), flake(70, 230, 1.9, 0.75), flake(255, 265, 1.4, 0.85)].join(",");

const CSS = `@media screen{
html:not(.xm-on) header a:has(>img){position:relative}
html:not(.xm-on) header a:has(>img)::after{content:"";position:absolute;z-index:2;left:5.8%;top:-36.6%;width:26.3%;aspect-ratio:48/40;background:url("data:image/svg+xml,${hat}") 0 0/100% 100% no-repeat;transform:rotate(-12deg);transform-origin:45% 85%;pointer-events:none}
html:not(.xm-on,.xm-seen) section[aria-labelledby="hero-title"]::before{content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;background:${snow};background-size:290px 300px;-webkit-mask-image:linear-gradient(90deg,transparent 38%,#000 64%);mask-image:linear-gradient(90deg,transparent 38%,#000 64%);animation:axon-first-snow 12s linear infinite}
@keyframes axon-first-snow{to{background-position:0 300px}}
}
/* From here on: the kit's own pieces, adjusted to this site (rather than in the kit files). */
/* Hero snow, pines and star stay behind the copy and cards. */
html.xm-on [data-axon="hero"]{isolation:isolate}
html.xm-on [data-axon="hero"]>:is(.xm-hero-layer,.xm-forest){z-index:-1}
/* The footer's winter scene is as large as the empty strip above the footer allows (measured in hooks.ts), or left out. */
html.xm-on [data-axon="footer"]>.xm-horizon{zoom:var(--axon-hills,1);top:12px;transform:translateY(calc(-100% + 2px))}
html.xm-on [data-axon-hills="none"]>.xm-horizon{display:none}
html.xm-on [data-axon="footer"]:not([data-site-footer]){--xm-horizon-bg:linear-gradient(90deg,#104b95,#052755 30%,#032555 52%,#063270 80%,#0c4188)}
/* Boughs on the inner pages stay clear of long headings; no charms on the blog photos. */
html.xm-on [data-xm-winter]>.xm-winter .xm-bough-wrap{width:clamp(96px,15vw,240px)}
html.xm-on article .axon-charm-inset .xm-charm-piece{display:none}
/* Landing pages have a fixed booking bar on small screens: keep the calm switch and the toast above it. */
@media (max-width:1024px){body:has(.alp-sticky,.axn-sticky) .xm-calm-toggle{bottom:104px}body:has(.alp-sticky,.axn-sticky) .xm-toast{bottom:160px}}
@media print{.xm-calm-toggle,.xm-toast,[class^="xm-"][aria-hidden="true"],.axon-santa-hat{display:none!important}}
@media (prefers-reduced-motion:reduce){html section[aria-labelledby="hero-title"]::before{animation:none!important}}`.replace(/\/\*.*?\*\//g, "");

const SCRIPT = `(function(){try{
var f=/[?&]season=(christmas|off)\\b/.exec(location.search),d=new Date(),t=("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
if(f?f[1]==="off":t<"${FROM}"||t>"${TO}")return;
var h=document.head,s=document.createElement("style");s.textContent=${JSON.stringify(CSS).replace(/</g, "\\u003c")};h.appendChild(s);
function load(tag,set,again){return new Promise(function(ok,no){var el=document.createElement(tag);for(var k in set)el[k]=set[k];el.onload=ok;
el.onerror=function(){el.remove();again?setTimeout(function(){load(tag,set).then(ok,no)},1500):no()};h.appendChild(el)})}
window.__axonSeason=Promise.all([load("link",{rel:"stylesheet",href:"${FILES}.css?v=${VERSION}"},true),load("script",{src:"${FILES}.js?v=${VERSION}"},true)]);window.__axonSeason.catch(function(){});
}catch(e){}})()`;

export function SeasonalHead() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
