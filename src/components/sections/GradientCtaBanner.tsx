import Image from "next/image";
import type { ReactNode } from "react";
import type { CtaSection } from "@/content/pages/types";
import { ButtonLink } from "@/components/ui/Button";
import { BannerBackdrop, bannerGradient } from "@/components/ui/BannerBackdrop";
import { cn } from "@/lib/utils";
import { Arrow } from "./AccommodationSections";
/**
 * Full-bleed blue call-to-action band: optional pill, heading with a cyan accent and curved underline, intro, one or two
 * pill buttons and the clipboard artwork on the right (stacked below the copy before lg). `accent` is the part of the
 * title shown in cyan. `splitFromSm` keeps the copy-left / artwork-right layout from 768px instead of 1181px (the artwork then
 * fills the band's full height on the right, at most 44% wide, cropped by object-cover rather than stretched) and hides the
 * artwork below 768px, where the copy takes the full width. `plain` drops the artwork. Every banner uses the shared
 * blue-to-navy background with soft discs (BannerBackdrop).
 */
export function GradientCtaBanner({ data, accent, titleId, splitFromSm = false, plain = false, wide = false, aside, actionsWithAside = false }: { data: CtaSection; accent: string; titleId: string; splitFromSm?: boolean; plain?: boolean; /** Copy spans the band with a wider paragraph (about three lines on desktop). */ wide?: boolean; /** Replaces the buttons with a card on the right of the copy (two columns from lg). */ aside?: ReactNode; /** Keep the buttons under the copy when an `aside` is given (otherwise the aside replaces them). */ actionsWithAside?: boolean }) {
  const [before, after] = data.title.includes(accent) ? data.title.split(accent) : [data.title, ""];
  const pill = "group rounded-full! px-7! whitespace-normal transition duration-300 hover:-translate-y-0.5 max-sm:px-5! max-sm:text-[14px]!";
  return (
    // Full-bleed band: no outer padding, so it sits flush against the sections above and below.
    // Static: `data-no-fx` also keeps the site-wide scroll entrances (ScrollEffects) off this band.
    <section aria-labelledby={titleId} data-no-fx>
        <div className={cn("relative isolate overflow-hidden text-white", bannerGradient)}>
          <BannerBackdrop />

          {/* Copy stays on the site's content width (the header's box) while the band itself runs edge to edge. */}
          <div className={cn("relative z-10 mx-auto w-full max-w-[1372px] px-4 py-10 sm:py-12 lg:py-14", !!aside && "grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20")}>
            <div className={aside || wide ? undefined : splitFromSm ? "sm:w-[56%]" : "lg:w-[56%]"}>
              {data.eyebrow && <p className="inline-block rounded-full bg-white/18 px-5 py-2 text-[15px] font-medium text-white/95 backdrop-blur-sm sm:text-[17px]">{data.eyebrow}</p>}
              <h2 id={titleId} className={cn("type-h2 text-balance", data.eyebrow && "mt-4")}>
                {before}
                {before !== data.title && (
                  <span className="relative inline-block text-[#4EDEFC]">
                    {accent}
                    <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute inset-x-[2%] -bottom-[0.22em] h-[0.2em] w-[96%]" fill="none">
                      <path d="M2 10 C 70 2, 190 2, 298 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                )}
                {after}
              </h2>
              {data.subtitle && <p className={cn("mt-5 text-pretty text-white/92", aside ? "max-w-[780px]" : wide ? "max-w-[1040px]" : "max-w-[640px]", plain ? "text-[16px] leading-[1.7] sm:text-[20px]" : "text-[16px] leading-[1.65] sm:text-[18px]")}>{data.subtitle}</p>}
              {(!aside || actionsWithAside) && (
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <ButtonLink href={data.primary.href} size="lg" variant={data.ctaStyle === "light" ? "white" : undefined} borderColor={data.ctaStyle === "homepage" ? "#FFFFFF" : undefined} className={cn(pill, "bg-white! font-semibold text-[#0A4FF0]! shadow-[0_10px_26px_-8px_rgba(0,20,80,.5)]! hover:bg-[#EAF2FF]!")}>
                  {data.primary.label}
                  <Arrow />
                </ButtonLink>
                {data.secondary && (
                  <ButtonLink
                    href={data.secondary.href}
                    size="lg"
                    variant={data.ctaStyle === "light" || data.ctaStyle === "homepage" ? "white" : undefined}
                    className={cn(pill, "border border-[#0CB4F6] bg-[linear-gradient(90deg,#0066FC,#009CFC)]! font-semibold text-white! shadow-[0_10px_30px_-6px_rgba(0,156,252,.65)]! hover:brightness-110")}
                  >
                    {data.secondary.label}
                    <Arrow />
                  </ButtonLink>
                )}
              </div>
              )}
            </div>
            {aside && <div>{aside}</div>}
          </div>

          {!plain && (
            <>
              {/* Clipboard artwork: fills the right of the card from lg (fading into the blue on its left edge), stacked below the copy before that. */}
              <div
                className={
                  splitFromSm
                    ? "hidden [mask-image:linear-gradient(to_right,transparent_0%,#000_24%)] sm:absolute sm:inset-y-0 sm:right-0 sm:block sm:h-full sm:aspect-[739/728] sm:max-w-[44%]"
                    : "relative aspect-[739/728] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-[739/728] lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_24%)]"
                }
              >
                <Image src="/images/assessment/journey/cta-banner-official-diagnosis-summary.webp" alt="ADHD Assessment Summary clipboard showing attention, impulsivity and activity level bars with a completed clinical evaluation checklist" fill sizes={splitFromSm ? "(min-width: 768px) 640px, 100vw" : "(min-width: 1024px) 640px, 100vw"} className="object-cover object-[60%_center]" />
              </div>
            </>
          )}
        </div>
    </section>
  );
}
