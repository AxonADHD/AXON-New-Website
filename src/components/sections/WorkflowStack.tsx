import Image from "next/image";
import { Building2, ClipboardCheck, Handshake, Link2, Share2, Stethoscope, type LucideIcon } from "lucide-react";
import type { StepsSection } from "@/content/pages/types";
import { ArmOnView } from "@/components/ui/ArmOnView";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** The small icon beside each step number, chosen for what that step is about (partner, details, magic link, screening, results shared, consultation). */
const stepIcons: LucideIcon[] = [Handshake, Building2, Link2, ClipboardCheck, Share2, Stethoscope];

/**
 * The "Add New Provider Group" form, drawn in HTML/CSS instead of an image. It is laid out on the 609 × 346 canvas of the original picture: every
 * measurement below is in those pixels, converted to cqw (units of the drawing's width) so the whole thing scales as one piece.
 */
const u = (px: number) => `${(px / 609) * 100}cqw`;
type Box = { x: number; y: number; w?: number; h?: number };
const at = ({ x, y, w, h }: Box): React.CSSProperties => ({ position: "absolute", left: u(x), top: u(y), width: w ? u(w) : undefined, height: h ? u(h) : undefined });

/** A form field: grey caption bar + red asterisk above a white input holding a dark bar. */
function MockField({ x, y, w, h = 19, cap = 48, bar = 96, tall }: { x: number; y: number; w: number; h?: number; cap?: number; bar?: number; tall?: boolean }) {
  return (
    <>
      <span aria-hidden className="absolute rounded-full bg-[#CDD1D6]" style={{ ...at({ x, y: y - 11, w: cap, h: 4 }) }} />
      <span aria-hidden className="absolute font-bold text-[#E0314B]" style={{ left: u(x + cap + 4), top: u(y - 16), fontSize: u(9), lineHeight: 1 }}>
        *
      </span>
      <span aria-hidden className="absolute rounded-[0.7cqw] border border-[#D3D7DC] bg-white" style={at({ x, y, w, h })}>
        <span className="absolute rounded-full bg-[#6C7378]" style={{ left: u(8), top: tall ? u(7) : u(h / 2 - 2), width: u(bar), height: u(4) }} />
      </span>
    </>
  );
}

function FormMock() {
  // Canvas coordinates; the form window's origin is (147, 10), so its children use that offset.
  const fx = 147;
  const fy = 10;
  const f = (x: number, y: number) => ({ x: x - fx, y: y - fy });
  const pill = "absolute rounded-[0.9cqw] bg-white font-bold whitespace-nowrap text-[#2F3640] shadow-[0_1.2cqw_3.4cqw_-1cqw_rgba(30,58,107,.28)]";
  return (
    <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-visible [container-type:inline-size]" style={{ aspectRatio: "609 / 346" }}>
      <div role="img" aria-label="Add New Provider Group form with provider and point-of-contact fields" className="absolute inset-0">
        {/* Pale-blue backing */}
        <span aria-hidden className="absolute bg-[#E6EFFD]" style={{ ...at({ x: 20, y: 35, w: 548, h: 293 }), borderRadius: u(24) }} />
        {/* Form window, running past the backing to the bottom of the picture */}
        <div className="absolute bg-white shadow-[0_1.6cqw_4.4cqw_-1.6cqw_rgba(30,58,107,.3)]" style={{ ...at({ x: fx, y: fy, w: 375, h: 360 }), borderRadius: `${u(8)} ${u(8)} 0 0` }}>
          <span aria-hidden className="absolute right-0 left-0 border-b border-[#E7E9EC]" style={{ top: u(28) }} />
          <span aria-hidden className="absolute text-[#3A4048]" style={{ left: u(353), top: u(6), fontSize: u(14), lineHeight: 1 }}>
            ×
          </span>
          {/* Avatar + upload badge */}
          <span aria-hidden className="absolute grid place-items-center rounded-full bg-[#E3E5E8]" style={at({ x: 5, y: 56, w: 68, h: 68 })}>
            <svg viewBox="0 0 24 24" style={{ width: u(30), height: u(30) }} fill="none" stroke="#B5BBC3" strokeWidth="2" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <path d="M5 17 L10 11 L13 15 L15.5 12.5 L19 17Z" fill="#B5BBC3" stroke="none" />
            </svg>
          </span>
          <span aria-hidden className="absolute grid place-items-center rounded-full border border-[#43AFD9] bg-white" style={at({ x: 52, y: 101, w: 22, h: 22 })}>
            <svg viewBox="0 0 24 24" style={{ width: u(11), height: u(11) }} fill="none" stroke="#43AFD9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 18V6M6 11l6-6 6 6" />
            </svg>
          </span>
          <MockField {...f(234, 79)} w={280} />
          <MockField {...f(234, 122)} w={136} />
          <MockField {...f(378, 122)} w={136} />
          <MockField {...f(234, 164)} w={280} h={46} tall />
          <span aria-hidden className="absolute right-0 left-0 border-t border-[#E7E9EC]" style={{ top: u(212) }} />
          <MockField {...f(153, 264)} w={176} cap={44} bar={96} />
          <MockField {...f(338, 264)} w={176} cap={44} bar={96} />
          <MockField {...f(153, 307)} w={176} cap={44} bar={96} />
          <MockField {...f(338, 307)} w={176} cap={44} bar={96} />
        </div>
        <span className={pill} style={{ ...at({ x: 70, y: 17, w: 200, h: 39 }), display: "grid", placeItems: "center", fontSize: u(14.5) }}>
          Add New Provider Group
        </span>
        <span className={pill} style={{ ...at({ x: 105, y: 204, w: 92, h: 37 }), display: "grid", placeItems: "center", fontSize: u(14.5) }}>
          POC Info
        </span>
      </div>
    </div>
  );
}

/*
 * The two connector curves, traced from the design reference (1440px frame; sizes are in its pixels). They are not mirror
 * images: the one running right is a wide sweep, the one running back left is shorter and steeper.
 * `left` / `width` are shares of the 1340px row, `top` is how far above the row's edge the line starts, and `head` places
 * the arrowhead on the curve, rotated to its direction there.
 */
const CONNECTORS = {
  right: { w: 319, h: 261, path: "M0 0C57.4 130.5 165.9 248 319 261", head: { x: 114.1, y: 165.8, angle: 43.5 }, box: "-top-[75px] left-[28.3%] w-[23.8%]" },
  left: { w: 177, h: 204, path: "M177 0C138.1 75.5 74.3 163.2 0 204", head: { x: 105.3, y: 110.6, angle: 129 }, box: "-top-[90px] left-[47.7%] w-[13.2%]" },
} as const;

/**
 * Dashed curve from under the previous step's picture to the side of this one, with a hollow arrowhead partway along.
 * `fromLeft`: the previous picture is on the left, so the curve runs down to the right; otherwise it runs back to the left.
 * Desktop only, where the pictures sit on alternating sides. The text columns are pushed to the outer edges (below), so
 * the line and arrowhead never cross a number or title.
 */
function Connector({ fromLeft, id }: { fromLeft: boolean; id: string }) {
  const c = CONNECTORS[fromLeft ? "right" : "left"];
  const at = `translate(${c.head.x} ${c.head.y}) rotate(${c.head.angle})`;
  return (
    <svg aria-hidden data-connector viewBox={`0 0 ${c.w} ${c.h}`} fill="none" stroke="#E1E5EF" className={cn("pointer-events-none absolute hidden h-auto overflow-visible lg:block", c.box)}>
      {/* The dashes break around the arrowhead. */}
      <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width={c.w + 40} height={c.h + 40}>
        <rect x="-20" y="-20" width={c.w + 40} height={c.h + 40} fill="#fff" />
        <ellipse transform={at} rx="17" ry="11" fill="#000" />
      </mask>
      <path d={c.path} strokeWidth="2" strokeDasharray="8 8" mask={`url(#${id})`} />
      {/* Hollow triangle (19 wide, 23.5 long) with the line's last dash just inside its back edge. */}
      <g transform={at} strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 0-11.5-9.6V9.6Z" strokeWidth="2.75" />
        <path d="M-11.5 0H-4.5" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/*
 * Scroll entrance, per row (ArmOnView): once armed, the two halves wait off to their own sides, then glide in when the
 * row scrolls into view. Without JavaScript, or with reduced motion, the row is never armed and simply shows in place.
 * The transition exists only in the "in view" state, so arming a row never animates it away.
 */
const slideBase =
  "group-data-[armed]/row:opacity-0 group-data-[inview]/row:opacity-100! group-data-[inview]/row:translate-x-0! group-data-[inview]/row:transition-[opacity,translate] group-data-[inview]/row:duration-[1100ms] group-data-[inview]/row:ease-[cubic-bezier(0.22,1,0.36,1)]";
const slideFrom = {
  left: cn(slideBase, "group-data-[armed]/row:-translate-x-10 lg:group-data-[armed]/row:-translate-x-24"),
  right: cn(slideBase, "group-data-[armed]/row:translate-x-10 lg:group-data-[armed]/row:translate-x-24"),
};

/**
 * "How Our Referral Workflow Works": one row per step, with the picture and the text swapping sides from row to row on
 * alternating pale and white bands. Each row has a large soft number with an icon, the title and the text, and dashed
 * arrows lead from step to step. As a row scrolls into view, its picture and text slide in from their own sides. Below lg
 * every row stacks (picture, then text).
 */
export function WorkflowStack({ data }: { data: StepsSection }) {
  const titleId = `${data.id ?? "workflow"}-title`;
  return (
    <section id={data.id} className="scroll-mt-[var(--header-offset)] bg-white section-py pb-0!" aria-labelledby={titleId}>
      <Container>
        <SectionHeading title={data.title} subtitle={data.subtitle} id={titleId} />
      </Container>

      <ol className="mt-8 overflow-x-clip sm:mt-10" data-no-fx>
        {data.items.map((step, i) => {
          // Rows alternate picture-left / picture-right, starting on the left.
          const flip = i % 2 === 1;
          const Icon = stepIcons[i % stepIcons.length];
          return (
            <li key={step.title} className={cn("relative", i % 2 === 0 ? "bg-[#F8FBFF]" : "bg-white")}>
              <ArmOnView className="group/row relative mx-auto grid w-full max-w-[1340px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-24 lg:py-16">
                {i > 0 && <Connector fromLeft={(i - 1) % 2 === 0} id={`${titleId}-gap-${i}`} />}

                <div className={cn("relative z-10 mx-auto w-full max-w-[580px]", flip && "lg:order-2")}>
                  <div className={slideFrom[flip ? "right" : "left"]}>
                    {step.mock === "form" ? (
                      <div className="relative aspect-[609/346] w-full">
                        <FormMock />
                      </div>
                    ) : (
                      step.image && <Image src={step.image.src} alt={step.image.alt} width={step.image.width} height={step.image.height} sizes="(max-width: 1023px) 92vw, 580px" className="mx-auto h-auto max-h-[440px] w-full object-contain" />
                    )}
                  </div>
                </div>

                {/* Text hugs the outer edge of its column, leaving the middle free for the connector. */}
                <div className={cn("mx-auto w-full max-w-[580px] lg:mx-0 lg:max-w-[440px]", flip ? "lg:order-1 lg:justify-self-start" : "lg:justify-self-end")}>
                  <div className={cn(slideFrom[flip ? "left" : "right"], "group-data-[inview]/row:delay-150")}>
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
                    <p className="mt-3 text-[16px] leading-[1.7] text-pretty text-body sm:text-[18px]">{step.text}</p>
                    {step.details?.map((d) => (
                      <div key={d.title} className="mt-5 rounded-[14px] border border-primary-100 bg-white/70 px-4 py-3.5">
                        <p className="text-[15px] font-bold text-navy">{d.title}</p>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-body">{d.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ArmOnView>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
