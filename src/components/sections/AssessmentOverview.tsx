import { ClipboardCheck, ShieldCheck, UsersRound, Wallet } from "lucide-react";
import type { AssessmentOverviewSection } from "@/content/pages/types";
import { Reveal } from "@/components/ui/Reveal";
import { PathCard, pathTones } from "./AdhdCareSections";
import { VideoWithFullscreen } from "./AssessmentVideo";

const icons = {
  clinician: UsersRound,
  shield: ShieldCheck,
  insurance: Wallet,
  document: ClipboardCheck,
} as const;

/** Card accents in reading order (blue, green, orange, purple), as on the home page's "clarity" cards. */
const cardTones: Array<keyof typeof pathTones> = ["blue", "green", "orange", "purple"];

/**
 * Centred heading and intro on top; below, four icon feature cards (the shared PathCard) on the left and the
 * plain video (no frame, border or shadow) on the right.
 */
export function AssessmentOverview({ data }: { data: AssessmentOverviewSection }) {
  const { video } = data;
  const [lead, accent] = data.title.split(data.accent);

  return (
    // Same background as "What You'll Learn from the Free Assessment" and "How we support you".
    <section className="relative overflow-hidden bg-[linear-gradient(249deg,#dfeaf4_24.89%,hsla(0,0%,100%,0.2)_64.07%)]! section-py" aria-label={data.title}>
      <div className="mx-auto w-full max-w-[1372px] px-4">
        <div className="mx-auto max-w-[940px] text-center">
          {data.eyebrow && (
            <p className="mb-3 flex items-center justify-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-primary uppercase">
              <span aria-hidden className="h-0.5 w-8 rounded-full bg-primary" />
              {data.eyebrow}
            </p>
          )}
          <h2 className="type-h2 text-navy text-balance">
            {lead}
            <span className="relative inline-block whitespace-nowrap text-primary">
              {data.accent}
              <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[0.22em] h-[0.2em] w-full text-primary/45" fill="none">
                <path d="M2 10 C 70 2, 190 2, 298 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            {accent}
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[16px] leading-[1.7] sm:text-[20px] text-pretty text-body">{data.subtitle}</p>
        </div>

      </div>

      {/* From lg: the four cards (2×2) on the left, the video on the right. Below lg they stack, video first. */}
      <div className="mx-auto mt-10 grid w-full max-w-[1372px] gap-10 px-4 lg:mt-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-8">
        {/* Plain video: no laptop frame, border or shadow; 16:9 at every size. */}
        <div className="min-w-0 lg:order-2">
          <VideoWithFullscreen buttonLabel="See All Videos" id={video.id} title={video.title} poster="maxres" className="[&>div]:shadow-none" />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:order-1">
          {data.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="flex">
                <Reveal delay={i * 0.06} className="flex w-full">
                  <PathCard compact tone={cardTones[i % cardTones.length]} icon={<Icon className="size-6" strokeWidth={1.9} aria-hidden />} title={item.title} text={item.text} />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
