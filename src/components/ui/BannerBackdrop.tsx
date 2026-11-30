import { cn } from "@/lib/utils";

/** Blue-to-navy ground shared by the blue call-to-action banners. */
export const bannerGradient = "bg-[linear-gradient(90deg,#256ACB_0%,#256ACB_8%,#2363BE_34%,#1F5095_68%,#214C86_85%,#26487A_100%)]";

/**
 * The matching decoration: three solid, slightly darker discs. One low on the left (placed as in the design reference),
 * and two on the right, at the top and bottom, partly off the band. Their size follows the screen width (110px on phones,
 * up to 280px), so they never crowd the text. The right-hand discs are darkened by opacity, because the gradient behind
 * them is navy there, where the left disc's solid blue would look lighter than the ground instead of darker.
 * The parent must be `relative isolate overflow-hidden`.
 */
export function BannerBackdrop() {
  const disc = "pointer-events-none absolute -z-10 size-(--disc) rounded-full";
  return (
    <div aria-hidden className="contents [--disc:clamp(110px,13.4vw,280px)]">
      <span className={cn(disc, "bottom-[calc(var(--disc)*-0.02)] left-[calc(var(--disc)*-0.29)] bg-[#2361C7]")} />
      <span className={cn(disc, "top-[calc(var(--disc)*-0.24)] right-[calc(var(--disc)*-0.2)] bg-[#0B2A63]/20")} />
      <span className={cn(disc, "right-[calc(var(--disc)*0.53)] bottom-[calc(var(--disc)*-0.36)] bg-[#0B2A63]/20")} />
    </div>
  );
}
