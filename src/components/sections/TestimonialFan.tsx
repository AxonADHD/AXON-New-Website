"use client";

import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { TestimonialCarouselSection } from "@/content/pages/types";
import { trustBar } from "@/content/trust";
import { cn } from "@/lib/utils";

type Item = TestimonialCarouselSection["items"][number];

const avatarColors = ["#E99B19", "#36A875", "#4C82D8", "#E86A92", "#6B7280", "#D9531E", "#2E7D32", "#8B5CF6"];

/** Initials from the name before any credentials ("Jennie Byrne, MD, Ph.D" → JB, "S.S., MD" → SS). */
function initials(name: string) {
  const words = name.split(",")[0].split(/\s+/).filter((w) => w && !/^dr\.?$/i.test(w));
  if (words.length === 1) return words[0].replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
}

/** Where a card sits relative to the active one (d = 0 centre, ±1 and ±2 fanned out behind it on either side). */
const POSE: Record<number, { x: number; scale: number; z: number; tone: string; opacity: number }> = {
  0: { x: 0, scale: 1, z: 30, tone: "bg-white text-[#0B1F4D] shadow-[0_30px_70px_-24px_rgba(18,61,106,.45)]", opacity: 1 },
  1: { x: 60, scale: 0.9, z: 20, tone: "bg-[#DCE5F1] text-[#0B1F4D]/70 shadow-[0_18px_40px_-24px_rgba(18,61,106,.35)]", opacity: 1 },
  [-1]: { x: -60, scale: 0.9, z: 20, tone: "bg-[#DCE5F1] text-[#0B1F4D]/70 shadow-[0_18px_40px_-24px_rgba(18,61,106,.35)]", opacity: 1 },
  2: { x: 96, scale: 0.8, z: 10, tone: "bg-[#C9D6E8] text-[#0B1F4D]/55", opacity: 1 },
  [-2]: { x: -96, scale: 0.8, z: 10, tone: "bg-[#C9D6E8] text-[#0B1F4D]/55", opacity: 1 },
};

/**
 * `glass` look (home page), measured from the design reference: a 385 x 357 front card, neighbours at 87% and 74% of its
 * size, offset by about 70% and 123% of its width, all pale blue frosted glass.
 */
const GLASS_SIDE = "border border-white/90 bg-[linear-gradient(160deg,rgba(247,251,255,.95)_0%,rgba(230,240,254,.95)_100%)] text-[#0B1F4D] shadow-[0_24px_50px_-24px_rgba(52,112,205,.55)] backdrop-blur-md";
const GLASS_POSE: typeof POSE = {
  0: { x: 0, scale: 1, z: 30, tone: "border-[1.5px] border-[#D3E3F9] bg-[linear-gradient(160deg,#FFFFFF_0%,#FAFCFF_100%)] text-[#0B1F4D] shadow-[0_34px_70px_-24px_rgba(52,112,205,.55)]", opacity: 1 },
  1: { x: 69.5, scale: 0.871, z: 20, tone: GLASS_SIDE, opacity: 1 },
  [-1]: { x: -69.5, scale: 0.871, z: 20, tone: GLASS_SIDE, opacity: 1 },
  2: { x: 123, scale: 0.742, z: 10, tone: GLASS_SIDE, opacity: 0.92 },
  [-2]: { x: -123, scale: 0.742, z: 10, tone: GLASS_SIDE, opacity: 0.92 },
};

function Star({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden>
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
    </svg>
  );
}

function Nav({ dir, onClick, className, large }: { dir: "prev" | "next"; onClick: () => void; className?: string; /** Reference size (home page). */ large?: boolean }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous testimonial" : "Next testimonial"}
      className={cn("relative z-40 shrink-0 place-items-center rounded-full bg-white text-primary shadow-[0_8px_22px_-8px_rgba(37,120,202,.5)] transition-colors hover:bg-[#F1F6FD]", large ? "size-11 sm:size-[55px] text-[#1F6FE0]" : "size-11 sm:size-12", className ?? "grid")}
    >
      <Icon aria-hidden className={large ? "size-5 sm:size-7" : "size-5"} strokeWidth={large ? 2.75 : 2.5} />
    </button>
  );
}

/**
 * Testimonials as a fanned stack: the current card sits in front (white, full size) with the neighbours tucked behind it on both sides,
 * smaller and greyed. Arrows, dots, a click on a side card and a swipe all bring another card to the front.
 */
export function TestimonialFan({ items, look, autoPlayMs }: { items: Item[]; look?: "glass"; /** Advance on a timer; pauses on hover, keyboard focus, an open quote and with reduced motion. */ autoPlayMs?: number }) {
  const glass = look === "glass";
  const n = items.length;
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const liveId = useId();
  const [paused, setPaused] = useState(false);
  /** Home page: whether the front card's review is actually cut off at its current size (drives "Read more"). */
  const [cut, setCut] = useState(false);
  const frontQuote = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const p = frontQuote.current;
    if (!glass || !p || open) return;
    const measure = () => setCut(p.scrollHeight > p.clientHeight + 2);
    // Observes size changes too, so it re-checks after a resize or when the web font arrives.
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    return () => ro.disconnect();
  }, [glass, i, open]);

  useEffect(() => {
    if (!autoPlayMs || paused || open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((p) => (p + 1) % n);
    }, autoPlayMs);
    return () => window.clearInterval(id);
  }, [autoPlayMs, paused, open, n]);
  const go = (p: number) => {
    setI(((p % n) + n) % n);
    setOpen(false);
  };
  // Signed shortest distance of card k from the active one, in [-n/2, n/2).
  const dist = (k: number) => ((((k - i) % n) + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      className="mt-10 sm:mt-14"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className={cn("flex items-center", glass ? "gap-0 lg:-mx-4" : "gap-3 sm:gap-6")}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        }}
      >
        <Nav dir="prev" large={glass} onClick={() => go(i - 1)} className="hidden sm:grid" />

        <ul id={liveId} aria-live={autoPlayMs && !paused ? "off" : "polite"} className="relative grid min-w-0 flex-1 justify-items-center py-4">
          {items.map((item, k) => {
            const d = dist(k);
            const pose = (glass ? GLASS_POSE : POSE)[d];
            const active = d === 0;
            return (
              <li
                key={item.name}
                aria-hidden={!active}
                inert={!active}
                onClick={!active && pose ? () => go(k) : undefined}
                className={cn(
                  "col-start-1 row-start-1 self-stretch transition-[transform,opacity] duration-500 ease-brand motion-reduce:transition-none",
                  glass ? "w-[min(385px,78vw)] lg:w-[min(385px,26.7vw)]" : "w-[min(420px,78vw)]",
                  !pose && "pointer-events-none opacity-0",
                  pose && !active && "cursor-pointer",
                )}
                style={{
                  transform: pose ? `translateX(${pose.x}%) scale(${pose.scale})` : `translateX(${d > 0 ? 120 : -120}%) scale(.7)`,
                  opacity: pose?.opacity,
                  zIndex: pose?.z ?? 0,
                }}
              >
                <figure className={cn("flex h-full flex-col rounded-[22px] transition-colors duration-500", glass ? "min-h-[357px] px-6 pt-8 pb-7 sm:px-[30px]" : "min-h-[320px] p-5 sm:p-7", pose?.tone, Math.abs(d) === 2 && "max-sm:hidden")}>
                  <div aria-hidden className={cn("flex items-center justify-between", glass && Math.abs(d) === 2 && "[&>img]:opacity-0")}>
                    <div className={cn("flex gap-1", glass ? "text-[#FDB913]" : "text-[#F5A623]")}>
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star key={s} className={glass ? "size-[23px]" : undefined} />
                      ))}
                    </div>
                    {/* The official Google "G", as used in the hero's Google Reviews row */}
                    <Image src={trustBar.google.src} alt="" width={36} height={36} className={glass ? "size-9" : "size-7"} />
                  </div>
                  <blockquote className={cn("flex-1", glass ? "mt-[22px]" : "mt-4")}>
                    <p ref={active ? frontQuote : undefined} className={cn("text-pretty", glass ? "text-[16px] leading-[1.48] sm:text-[19.5px] lg:text-[clamp(16px,1.36vw,19.5px)]" : "text-[16px] leading-[1.65]", !(open && active) && (glass ? "line-clamp-5" : "line-clamp-7"))}>“{item.quote}”</p>
                    {active && !glass && (
                      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="group mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
                        {open ? "Read less" : "Read more"}
                        {open ? <ArrowUp aria-hidden className="size-4" /> : <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />}
                      </button>
                    )}
                  </blockquote>
                  <figcaption className={cn("flex items-center border-t", glass && "max-sm:flex-wrap", glass ? cn("mt-5 gap-[15px] pt-[22px]", active ? "border-[#CBD9EF]" : "border-transparent") : "mt-5 gap-3 border-current/15 pt-5")}>
                    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full font-semibold text-white", glass ? "size-[55px] text-[19px]" : "size-11 text-[15px]")} style={{ backgroundColor: glass ? "#1F6FE0" : avatarColors[k % avatarColors.length] }}>
                      {initials(item.name)}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block leading-snug font-semibold break-words", glass ? "text-[18px]" : "text-[16px]")}>{item.name}</span>
                      <span className={cn("mt-0.5 block leading-snug", glass ? "text-[16px] text-[#6479A0]" : "text-[14px] opacity-75")}>{item.role}</span>
                    </span>
                    {/* Home page: beside the name, and only when the review is longer than the card shows. */}
                    {glass && active && (cut || open) && (
                      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="ml-auto shrink-0 text-[14px] font-semibold text-primary hover:underline max-sm:w-full max-sm:text-left">
                        {open ? "Read less" : "Read more"}
                      </button>
                    )}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <Nav dir="next" large={glass} onClick={() => go(i + 1)} className="hidden sm:grid" />
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8">
        <Nav dir="prev" large={glass} onClick={() => go(i - 1)} className="sm:hidden" />
        <div className={cn("flex items-center", glass ? "gap-2 sm:gap-3" : "gap-2.5")} role="group" aria-label="Choose testimonial">
          {items.map((it, k) => (
            <button
              key={it.name}
              type="button"
              onClick={() => go(k)}
              aria-label={`Show testimonial ${k + 1} of ${n}: ${it.name}`}
              aria-current={k === i}
              className={cn("rounded-full transition-colors", glass ? "size-2.5 sm:size-[13px]" : "size-2.5", k === i ? (glass ? "bg-[#1F6FE0]" : "bg-primary") : glass ? "bg-[#B9D0F1] hover:bg-primary/50" : "bg-[#C9DAEE] hover:bg-primary/50")}
            />
          ))}
        </div>
        <Nav dir="next" large={glass} onClick={() => go(i + 1)} className="sm:hidden" />
      </div>
    </div>
  );
}
