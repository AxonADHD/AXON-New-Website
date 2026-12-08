import { ArrowRight, Brain } from "lucide-react";
import { announcement } from "@/content/site";

export function AnnouncementBar() {
  return (
    // Fixed height (--announce-height in globals.css) so scroll offsets and pinned sections can account for it exactly.
    <div className="flex h-[var(--announce-height)] items-center justify-center bg-[image:var(--announce-bg)] font-sans text-white">
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 text-center text-[12.5px] leading-[1.4] font-medium lg:text-[13.5px]">
        <span>
          <Brain aria-hidden className="mr-2 inline-block size-4 align-[-3px]" />
          {announcement.text}
          <ArrowRight aria-hidden className="ml-2 inline-block size-4 align-[-3px]" />
        </span>
        <a
          href={announcement.cta.href}
          className="announce-pulse inline-block rounded-[4px] font-bold whitespace-nowrap text-[#FFB547] [text-shadow:0_1px_3px_rgba(0,0,0,.15)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {announcement.cta.label}
        </a>
      </p>
    </div>
  );
}
