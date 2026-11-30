"use client";

import Image from "next/image";
import { BriefcaseMedical, ClipboardList, ShieldCheck, Video, type LucideIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import type { StepsSection } from "@/content/pages/types";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** One icon per step, in order (as in the reference: booking, video call, report, treatment). */
const ICONS: LucideIcon[] = [ShieldCheck, Video, ClipboardList, BriefcaseMedical];

/** A step is reached once the top of its row passes this height of the screen (0 = top, 1 = bottom). */
const ACTIVE_LINE = 0.6;

/**
 * Assessment steps as a vertical timeline, with the line from the live axonadhd.com page: a gray track with a round marker
 * halfway down each step; the blue fill jumps from marker to marker as each step is reached. One row per step with
 * its picture on the left and a large soft number, icon, title and text on the right. Rows 1 and 3 sit on a pale band.
 * Below md each row stacks (picture, then text).
 */
export function AssessmentSteps({ items }: { items: StepsSection["items"] }) {
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const rows = useRef<Array<HTMLLIElement | null>>([]);

  // Written straight to the elements, so scrolling never re-renders the list.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      let reached: HTMLLIElement | null = null;
      rows.current.forEach((row) => {
        if (!row) return;
        const on = row.getBoundingClientRect().top <= window.innerHeight * ACTIVE_LINE;
        row.toggleAttribute("data-active", on);
        if (on) reached = row;
      });
      const last = reached as HTMLLIElement | null;
      const box = last?.getBoundingClientRect();
      // The fill ends at the centre of the last reached marker (the middle of its row).
      const height = box ? box.top + box.height / 2 - el.getBoundingClientRect().top : 0;
      if (fill.current) fill.current.style.height = `${Math.max(0, height).toFixed(1)}px`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mx-auto mt-10 w-full max-w-[1340px] pl-7 sm:pl-16 lg:mt-14">
      <div ref={track} aria-hidden className="absolute top-0 bottom-0 left-1 w-2 rounded-[10px] bg-[#E5E7EB]">
        <span ref={fill} className="absolute inset-x-0 top-0 h-0 rounded-[10px] bg-[linear-gradient(180deg,#C5DDFF_0%,#256ACC_100%)] transition-[height] duration-300 ease-[ease]" />
      </div>

      <ol className="space-y-6 lg:space-y-10">
        {items.map((step, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <li
              key={step.title}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className="group/step relative"
            >
              {/* Marker on the line, halfway down the step: gray until the step is reached, then blue. */}
              <span aria-hidden className="absolute top-1/2 -left-5 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CBD5E1] transition-colors duration-300 group-data-[active]/step:bg-[#2563EB] sm:-left-14" />
              <Reveal>
                <div className={cn("grid items-center gap-6 rounded-[16px] px-4 py-6 sm:px-8 md:grid-cols-[1.15fr_1fr] md:gap-10 lg:gap-16 lg:py-10", i % 2 === 0 && "bg-[#F6F9FE]")}>
                  {step.image && (
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      width={step.image.width}
                      height={step.image.height}
                      sizes="(max-width: 767px) 90vw, 720px"
                      className="mx-auto h-auto w-full max-w-[720px]"
                    />
                  )}
                  <div className="min-w-0">
                    <p aria-hidden className="flex items-center gap-1">
                      <span className="font-display text-[64px] leading-none font-extrabold text-[#E7D9FB] lg:text-[80px]">{i + 1}</span>
                      <span className="grid size-10 place-items-center rounded-[10px] bg-[#F3ECFD] text-[#8B5CF6]">
                        <Icon className="size-5" strokeWidth={1.9} />
                      </span>
                    </p>
                    <h3 className="type-h3 mt-3 text-balance text-navy">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[16px] leading-[1.7] text-pretty text-body sm:text-[18px]">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
