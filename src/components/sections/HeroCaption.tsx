"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Seconds into the hero video at which each step starts: the first man fades into the second from 5.7s to 6.0s (both encodes). Re-time if the video changes. */
const STEPS = [0.3, 0.55, 5.8, 6.05];

const PHRASES = [
  { lead: "From", word: "Confusion", leadStep: 1, wordStep: 2 },
  { lead: "To", word: "Clarity", leadStep: 3, wordStep: 4 },
];

/**
 * "From CONFUSION" → "To CLARITY" on the right of the hero, following the hero video: each phrase shows with its scene,
 * and each word drops into place. With reduced motion (the video is hidden) both lines show together, without movement.
 */
export function HeroCaption() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const section = root.current?.closest("section");
    const video = section?.querySelector("video");
    if (!section || !video) return;
    let frame = 0;
    let onScreen = true;
    const read = () => setStep(STEPS.filter((at) => video.currentTime >= at).length);
    // Read every frame while it plays: `timeupdate` only fires about four times a second, which would lag behind the scene change.
    const tick = () => {
      read();
      frame = requestAnimationFrame(tick);
    };
    // Nothing to follow while the video is paused (not loaded yet, autoplay refused, reduced motion) or scrolled out of view.
    const start = () => {
      if (!frame && onScreen && !video.paused) frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      read();
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(section);
    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    video.addEventListener("seeked", read);
    start();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
      video.removeEventListener("seeked", read);
    };
  }, []);

  const word = (shown: boolean) =>
    cn(
      "inline-block transition-[opacity,translate] duration-300 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
      shown ? "translate-y-0 opacity-100" : "-translate-y-[0.55em] opacity-0",
    );

  return (
    <div ref={root} data-no-fx className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-10 lg:bottom-24">
      <p className="sr-only">From confusion to clarity</p>
      {/* Both phrases share one grid cell so they swap in the same spot, flush with the header's right edge. */}
      <div aria-hidden className="mx-auto grid w-full max-w-[1372px] justify-items-end px-4 lg:px-6">
        {PHRASES.map((p, i) => (
          <span
            key={p.word}
            className={cn(
              "flex items-baseline gap-[0.3em] font-display text-[clamp(20px,2.65vw,44px)] leading-none font-semibold whitespace-nowrap text-white [text-shadow:0_2px_14px_rgba(4,18,32,.7),0_1px_3px_rgba(4,18,32,.55)]",
              "[grid-area:1/1] motion-reduce:[grid-area:auto]",
              i > 0 && "motion-reduce:mt-2",
            )}
          >
            <span className={word(step >= p.leadStep && step <= (i === 0 ? 2 : 4))}>{p.lead}</span>
            <span className={cn("font-extrabold tracking-[0.01em] uppercase", word(step >= p.wordStep && step <= (i === 0 ? 2 : 4)))}>{p.word}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
