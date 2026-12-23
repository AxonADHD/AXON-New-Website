import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";

/**
 * Compact footer for the landing pages (/adhd-assessment-lp/ and /online-adhd-evaluation/): brand + blurb, a divider, the contact details
 * and a copyright bar on a deep-blue gradient. Replaces the site-wide footer on those routes (globals.css hides `[data-site-footer]`
 * while a landing-page header is mounted).
 */
const blurb = "Get your ADHD care right clear answers, concise treatment, and a collaborative community every step of the way.";

const row = "flex items-start gap-4 text-[17px] leading-[1.5] text-white transition-colors hover:text-[#8CC4FF] sm:text-[19px] lg:text-[20px]";
const icon = "mt-0.5 size-6 shrink-0 text-[#3B9BFF] sm:size-7";

export function LpFooter() {
  return (
    <footer
      className="relative isolate overflow-hidden text-white"
      style={{
        backgroundColor: "#031a3b",
        backgroundImage:
          "radial-gradient(55% 90% at 0% 0%, rgba(30,120,230,.6) 0%, transparent 62%), radial-gradient(60% 80% at 100% 100%, rgba(30,120,230,.55) 0%, transparent 60%), radial-gradient(45% 60% at 100% 0%, rgba(30,100,200,.28) 0%, transparent 70%), linear-gradient(115deg, #031a3b 0%, #04285c 55%, #053a7d 100%)",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-x-[clamp(40px,6vw,92px)] lg:py-[72px]">
        <div>
          <Image
            src={site.footerLogo.src}
            alt="AXON ADHD Brand Logo"
            width={site.footerLogo.width}
            height={site.footerLogo.height}
            className="h-[44px] w-auto xs:h-[58px] lg:h-[52px]"
          />
          <p className="mt-6 max-w-[480px] text-[17px] leading-[1.75] text-white sm:text-[19px] lg:text-[20px]">{blurb}</p>
        </div>

        <span aria-hidden className="hidden bg-[#2F8CFF]/45 lg:block" />

        <div>
          <h2 className="text-[18px] font-bold tracking-[0.04em] text-[#3B9BFF] uppercase sm:text-[20px]">Need assistance ?</h2>
          <address className="mt-5 space-y-5 not-italic">
            <a href={`mailto:${site.email}`} className={row}>
              <Mail aria-hidden className={icon} fill="currentColor" stroke="#031a3b" strokeWidth={1.6} />
              {site.email}
            </a>
            <a href={site.phoneHref} className={row}>
              <Phone aria-hidden className={icon} fill="currentColor" stroke="#031a3b" strokeWidth={1.25} />
              {site.phone}
            </a>
            <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className={row}>
              <MapPin aria-hidden className={icon} fill="currentColor" stroke="#031a3b" strokeWidth={1.25} />
              {site.address.full}
            </a>
          </address>
          <p className="mt-6 border-t border-white/25 pt-5 text-[16px] text-white sm:text-[18px]">We typically respond within 2 business days.</p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-6 text-center text-[15px] text-white sm:px-8 sm:text-[17px] lg:justify-start lg:py-8">
          {site.copyright}
        </p>
        <p className="mx-auto -mt-4 w-full max-w-[1320px] px-4 pb-6 text-center text-[15px] text-white sm:px-8 sm:text-[17px] lg:-mt-6 lg:pb-8 lg:text-left">
          {site.credit.lead}{" "}
          <a href={site.credit.href} target="_blank" rel="noopener" className="font-semibold text-[#3B9BFF] transition-colors hover:text-[#4FC3F7]">
            {site.credit.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
