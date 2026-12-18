"use client";

import { Play } from "lucide-react";
import { useCallback, useState } from "react";
import { VideoModal } from "@/components/ui/VideoModal";

const embedSrc = (id: string) => `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
const iframeProps = { allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullScreen: true, referrerPolicy: "strict-origin-when-cross-origin" } as const;

/**
 * 16:9 player card (also the screen of the CSS laptop in AssessmentOverview). Click-to-load, so nothing autoplays.
 * `poster="maxres"` uses YouTube's 1280×720 thumbnail for large players (only exists for HD uploads).
 */
export function VideoCardPlayer({ id, title, className, poster = "hq" }: { id: string; title: string; className?: string; poster?: "hq" | "maxres" }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={className}>
      <div className="relative aspect-video overflow-hidden rounded-[20px] bg-navy shadow-[0_18px_44px_rgba(11,37,75,.22)]">
        {playing ? (
          <iframe src={embedSrc(id)} title={title} {...iframeProps} className="absolute inset-0 size-full border-0" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 size-full cursor-pointer">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube poster; avoids adding an image host to next.config */}
            <img src={`https://i.ytimg.com/vi/${id}/${poster}default.jpg`} alt={`Video thumbnail: ${title}`} loading="lazy" className="size-full object-cover transition-transform duration-500 ease-brand group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-navy/15" />
            <span aria-hidden className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-[0_6px_18px_rgba(6,22,46,.35)] transition-transform duration-300 ease-brand group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * VideoCardPlayer with the homepage's pill button over its top-right corner (top-left would cover the poster's logo).
 * The button opens the video in the same full-screen popup as the "How we support you" cards.
 */
export function VideoWithFullscreen({ buttonLabel, ...player }: { buttonLabel: string; id: string; title: string; className?: string; poster?: "hq" | "maxres" }) {
  const [open, setOpen] = useState(false);
  /** Bumped on each open: remounting the inline player stops it, so two copies never play at once. */
  const [run, setRun] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className="group/full relative">
      <VideoCardPlayer key={run} {...player} />
      <button
        type="button"
        onClick={() => {
          setRun((n) => n + 1);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-label={`${buttonLabel} – ${player.title}`}
        className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-2 text-[12px] leading-none font-medium tracking-[0.02em] text-[#4B4F58] uppercase shadow-[inset_0_1px_0_rgba(255,255,255,.6)] backdrop-blur-md transition-[background,color,box-shadow] duration-300 group-hover/full:bg-[linear-gradient(90deg,#1E64AA_0%,#2578CA_45%,#5498DB_100%)] group-hover/full:text-white group-hover/full:shadow-[0_12px_28px_rgba(37,120,202,.35)] hover:brightness-110 sm:top-4 sm:right-4"
      >
        <Play aria-hidden className="size-3 shrink-0 fill-current" />
        {buttonLabel}
      </button>
      <VideoModal video={open ? { id: player.id, title: player.title } : null} onClose={close} />
    </div>
  );
}
