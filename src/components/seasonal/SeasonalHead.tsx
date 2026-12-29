/**
 * First half of the New Year theme: runs while the HTML is still being read, before anything is painted. In season it
 *  1. shows the party hat on the logo straight away, as plain CSS in <head> (React's own markup is not touched, so hydration is unaffected);
 *  2. starts downloading the kit, so it is ready by the time SeasonalLayer may decorate the page. The kit's `ny-on` class then retires 1.
 * Out of season it does nothing and downloads nothing.
 *
 * Season: December 27 to January 7 in the visitor's local time (it runs over the new year). Preview on any date with `?season=newyear`,
 * hide with `?season=off`.
 */
const FROM = "12-27";
const TO = "01-07";
/** Under /images because CloudFront only serves known folders from S3; a new top-level folder in public/ is a 404 on the live site. */
const FILES = "/images/seasonal/axon-newyear.min";
/** Bump after changing the files in public/images/seasonal, so browsers fetch the new ones. */
const VERSION = "2";

/** The kit's party hat (same artwork, size and place on the logo's round icon), so nothing jumps when the kit's own takes over. */
const hat = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 46'><path d='M18 7 31 40Q18 44.5 5 40Z' fill='#256ACC'/><path d='M13.4 18.6 22.6 18.6 24.6 23.6 11.4 23.6ZM9.2 29.4 26.8 29.4 28.8 34.4 7.2 34.4Z' fill='#F5B83D'/><path d='M5 40Q18 44.5 31 40' fill='none' stroke='#fff' stroke-width='2.4' stroke-linecap='round'/><path d='M21 6c4-6 9-2 6 1s3 6 7 2' fill='none' stroke='#ff7a6b' stroke-width='1.6' stroke-linecap='round'/><circle cx='18' cy='6' r='4.4' fill='#ffe3a1' stroke='#F5B83D'/></svg>",
);

const CSS = `@media screen{
html:not(.ny-on) header a:has(>img){position:relative}
html:not(.ny-on) header a:has(>img)::after{content:"";position:absolute;z-index:2;left:10.5%;top:-45%;width:19%;aspect-ratio:36/46;background:url("data:image/svg+xml,${hat}") 0 0/100% 100% no-repeat;transform:rotate(-14deg);transform-origin:50% 95%;pointer-events:none;filter:drop-shadow(0 1px 1.5px rgba(26,39,72,.22))}
}
/* From here on: the kit's own pieces, adjusted to this site (rather than in the kit files). */
/* Landing pages have a fixed booking bar on small screens: keep the calm switch, the toast and the greeting above it. */
@media (max-width:1024px){body:has(.alp-sticky,.axn-sticky) .ny-calm-toggle{bottom:104px}body:has(.alp-sticky,.axn-sticky) .ny-toast{bottom:160px}body:has(.alp-sticky,.axn-sticky) .ny-greet{bottom:104px}}
@media print{.ny-calm-toggle,.ny-toast,.ny-greet,[class^="ny-"][aria-hidden="true"],.axon-party-hat{display:none!important}}`.replace(/\/\*.*?\*\//g, "");

// The season runs over the new year (FROM > TO), so it is "on or after FROM, or on or before TO".
const SCRIPT = `(function(){try{
var f=/[?&]season=(newyear|off)\\b/.exec(location.search),d=new Date(),t=("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
if(f?f[1]==="off":!(t>="${FROM}"||t<="${TO}"))return;
var h=document.head,s=document.createElement("style");s.textContent=${JSON.stringify(CSS).replace(/</g, "\\u003c")};h.appendChild(s);
function load(tag,set,again){return new Promise(function(ok,no){var el=document.createElement(tag);for(var k in set)el[k]=set[k];el.onload=ok;
el.onerror=function(){el.remove();again?setTimeout(function(){load(tag,set).then(ok,no)},1500):no()};h.appendChild(el)})}
window.__axonSeason=Promise.all([load("link",{rel:"stylesheet",href:"${FILES}.css?v=${VERSION}"},true),load("script",{src:"${FILES}.js?v=${VERSION}"},true)]);window.__axonSeason.catch(function(){});
}catch(e){}})()`;

export function SeasonalHead() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
