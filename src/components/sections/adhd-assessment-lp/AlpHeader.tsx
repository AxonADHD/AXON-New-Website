import Image from "next/image";
import Link from "next/link";
import { bookingHref, headerNav } from "@/content/adhd-assessment-lp";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Landing-page header: thin green strip, floating glass pill with the logo, links to this page's sections (centred in the pill) and the
 * booking button. The logo stays on this page (jumps to the top) instead of going to the homepage. Replaces the site-wide header on this route (the layout's header wrapper is hidden by
 * online-evaluation.css while this component is mounted). Same header box as the site header (12px top + 64px pill + 4px bottom = 80px, plus the 6px strip), so the hero's
 * `--header-height` pull-up still lines up.
 */
export function AlpHeader() {
  return (
    <div className="alp-lp-header sticky top-0 z-40">
      <div aria-hidden className="h-[6px] bg-[linear-gradient(90deg,#0B6654,#0D7C66_55%,#0A5C45)]" />
      <header className="px-4 pt-3 pb-1">
        <div className="relative mx-auto flex h-16 w-full max-w-[1340px] items-center justify-between gap-3 lg:gap-[clamp(10px,2.2vw,32px)] rounded-[40px] border border-white/60 bg-white/50 px-3 shadow-[0_12px_36px_rgba(15,27,46,.12),inset_0_1px_0_rgba(255,255,255,.7)] backdrop-blur-xl backdrop-saturate-150 xs:px-4">
          <Link href="#alp-top" aria-label={`${site.name} (back to top of this page)`} className="shrink-0">
            <Image
              src={site.headerLogo.src}
              alt={site.name}
              width={site.headerLogo.width}
              height={site.headerLogo.height}
              priority
              unoptimized
              className="h-[39px] w-auto max-[374px]:h-8 xs:h-[52px] lg:h-11"
            />
          </Link>

          <nav aria-label="On this page" className="hidden lg:absolute lg:top-0 lg:left-1/2 lg:flex lg:h-full lg:-translate-x-1/2">
            <ul className="flex items-stretch gap-1 font-sans xl:gap-2">
              {headerNav.map((item) => (
                <li key={item.href} className="flex items-center">
                  <a href={item.href} className="rounded-pill px-2 py-1.5 text-[14.5px] leading-[1.2] font-normal whitespace-nowrap text-ink-menu transition-colors duration-200 hover:text-brand xl:px-3 xl:text-[16px]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ButtonLink href={bookingHref("header-cta")} variant="primary" className="max-xs:w-auto">
            Book an Evaluation — $577
          </ButtonLink>
        </div>
      </header>
    </div>
  );
}
