"use client";

import { ChevronDown, Plus } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** `anchor` becomes the item's DOM id; visiting `#anchor` opens that item and scrolls to it. */
export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  anchor?: string;
};

/**
 * - `default`: one bordered panel with dividers (content pages, blog, trust center).
 * - `minimal`: single-column cards, Privacy-page type, "+" that turns into "×" (the /adhd-faqs page).
 * - `glassList`: compact rows in the minimal variant's card colours, with a small chevron and the blue answer bar (university FAQ split layout).
 * - `article`: blog article FAQ (matches the original WordPress post): separate 12px-radius white cards, chevron on the right.
 * - `cards`: separate rounded cards with a rotating chevron and a blue bar beside the answer (home page FAQ and /adhd-faqs).
 */
type Variant = "default" | "cards" | "minimal" | "glassList" | "article";

const styles: Record<
  Variant,
  {
    list: string;
    item: (open: boolean) => string;
    button: (open: boolean) => string;
    title: string;
    body: string;
  }
> = {
  default: {
    list: "divide-y divide-line-2 overflow-hidden rounded-panel border border-line-2 bg-white",
    item: () => "",
    button: (open) =>
      cn(
        "flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[16px] font-semibold text-navy transition-colors sm:px-7 sm:text-[18px]",
        open ? "bg-primary-soft" : "hover:bg-surface-2",
      ),
    title: "",
    body: "type-body prose-axon px-5 pt-1 pb-6 sm:px-7 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
  },
  minimal: {
    list: "flex flex-col gap-3 sm:gap-3.5",
    // Closed: white with a hairline border; hover tints it light blue. Open: soft grey-blue fill, no border.
    item: (open) =>
      cn(
        "rounded-[10px] border transition-[background-color,border-color] duration-300 ease-brand",
        open ? "border-transparent bg-[#F1F5F9]" : "border-[#E4E9F0] bg-white hover:border-[#BCD4EF] hover:bg-[#EEF5FD]",
      ),
    button: (open) =>
      cn(
        "flex w-full items-center gap-4 rounded-[10px] px-4 py-[18px] text-left transition-colors duration-200 sm:px-5",
        open ? "pb-2.5 text-[#111827]" : "text-[#111827] hover:text-primary",
      ),
    title: "min-w-0 flex-1 font-display text-[15px] leading-snug font-semibold sm:text-[16px]",
    // Same text styling as the Privacy Policy body: site font, grey copy, blue list markers and links.
    body: cn(
      "mx-4 mb-5 border-l-2 border-primary pl-3.5 font-sans text-[14px] leading-[1.75] break-words text-[#4B5563] sm:mx-5 sm:pl-4 sm:text-[15px]",
      "[&_p]:my-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
      "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ul]:marker:text-primary [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_ol]:marker:text-primary",
      "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_strong]:font-semibold [&_strong]:text-[#111827]",
    ),
  },
  glassList: {
    list: "flex flex-col gap-4",
    // Same card colours as the minimal (/adhd-faqs) accordion: white with a hairline border, light-blue hover, soft grey-blue fill when open.
    item: (open) =>
      cn(
        "overflow-hidden rounded-[16px] border transition-[background-color,border-color] duration-300 ease-brand",
        open ? "border-transparent bg-[#F1F5F9]" : "border-[#E4E9F0] bg-white hover:border-[#BCD4EF] hover:bg-[#EEF5FD]",
      ),
    button: () => "flex w-full items-center gap-3 px-5 py-4 text-left sm:gap-4 sm:px-7 sm:py-[22px]",
    title: "min-w-0 flex-1 text-[16px] leading-snug font-medium text-pretty text-[#0B1F4D] sm:text-[18px]",
    body: cn(
      "px-5 pb-6 text-left text-[15px] break-words text-[#4B5C75] sm:px-7 sm:text-[16px]",
      "[&>*]:m-0 [&>*]:pl-4 [&>*+*]:mt-3",
      // One bar for the whole answer, not one per paragraph.
      "relative before:absolute before:top-0 before:bottom-6 before:left-5 before:w-4 before:rounded-l-[16px] before:border-l-[4px] before:border-primary before:content-[''] sm:before:left-7",
      "[&_p]:leading-[1.75] [&_strong]:font-bold [&_strong]:text-[#0B1F4D]",
      "[&_ol]:list-decimal [&_ol]:pl-[calc(16px+1.25em)] [&_ul]:list-disc [&_ul]:pl-[calc(16px+1.25em)] [&_li]:leading-[1.75]",
      "[&_a]:text-primary [&_a]:no-underline [&_a:hover]:underline",
    ),
  },
  article: {
    list: "flex flex-col gap-2.5",
    item: (open) => cn("overflow-hidden rounded-xl border border-[#e3e8ee] bg-white transition-[box-shadow] duration-200", open && "shadow-[0_6px_18px_rgba(16,40,60,.07)]"),
    button: () => "flex w-full items-center gap-3 px-4 py-3.5 text-left text-[15px] leading-[1.5] font-normal text-[#37475a] sm:px-[18px] sm:py-4 sm:text-[16px] lg:text-[17px]",
    title: "min-w-0 flex-1",
    body: "px-4 pb-4 text-[15px] leading-[1.68] break-words text-[#37475a] sm:px-[18px] sm:pb-[18px] sm:text-[16px] lg:text-[17px] lg:leading-[1.72] [&_a]:text-[#0669ff] [&_li]:mb-1 [&_p]:m-0 [&_p+p]:mt-3 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5",
  },
  cards: {
    list: "flex flex-col gap-4",
    // Frosted glass, identical open or closed (the answer area has no fill of its own, so it shares the card's glass):
    // 65% white + 16px backdrop blur, a thin light blue-grey border, 20px corners, a soft diffused shadow and a faint
    // top highlight. Hover lifts the opacity and shadow very slightly. 65% keeps body text high-contrast.
    item: () =>
      cn(
        "overflow-hidden rounded-[20px] border border-[rgba(190,210,230,.45)] bg-white/65 backdrop-blur-lg transition-[background-color,box-shadow] duration-300 ease-brand hover:bg-white/75",
        "shadow-[0_8px_24px_rgba(35,65,100,.06),inset_0_1px_0_rgba(255,255,255,.8)] hover:shadow-[0_10px_28px_rgba(35,65,100,.09),inset_0_1px_0_rgba(255,255,255,.8)]",
      ),
    // Question and chevron share one flex row (no absolutely positioned icon), so the text gets all remaining width and
    // both stay vertically centred. Height comes from padding + text only: one line is 24+27.5+24 ≈ 76px from sm
    // (20+25+20 = 65px on mobile); longer questions simply add lines.
    button: (open) =>
      cn(
        "flex w-full items-center gap-3 p-5 text-left sm:gap-4 sm:px-[30px] sm:py-6",
        open ? "text-[#27313F]" : "text-[#1E242A] hover:text-[#27313F]",
      ),
    title: "min-w-0 flex-1 text-[16px] leading-[25px] font-medium text-pretty sm:text-[20px] sm:leading-[1.375]",
    // Each top-level block gets its own 4px bar; blocks have no margins, so consecutive bars read as one.
    body: cn(
      "px-5 pb-5 text-left text-[14px] break-words text-[#525E6F] sm:px-[30px] sm:pb-[30px] sm:text-[18px]",
      "[&>*]:relative [&>*]:m-0 [&>*]:pl-[18px] sm:[&>*]:pl-6",
      "[&>*]:before:absolute [&>*]:before:inset-y-0 [&>*]:before:left-0 [&>*]:before:w-1 [&>*]:before:rounded-full [&>*]:before:bg-primary [&>*]:before:content-['']",
      "[&_p]:leading-[1.8] [&_p]:text-[#4B5563] [&_strong]:font-bold",
      "[&_ol]:list-decimal [&_ol]:pl-[calc(24px+1.25em)] [&_ul]:list-disc [&_ul]:pl-[calc(24px+1.25em)] [&_li]:leading-[1.8]",
      "[&_a]:text-primary [&_a]:no-underline [&_a:hover]:text-primary-600 [&_a:hover]:underline",
    ),
  },
};

function Icon({ variant, open }: { variant: Variant; open: boolean }) {
  if (variant === "minimal") {
    return <Plus aria-hidden strokeWidth={1.5} className={cn("size-5 shrink-0 transition-transform duration-300 ease-brand", open ? "rotate-45 text-[#374151]" : "text-current")} />;
  }
  if (variant === "glassList") {
    return <Plus aria-hidden strokeWidth={1.5} className={cn("size-5 shrink-0 transition-transform duration-300 ease-brand", open ? "rotate-45 text-[#374151]" : "text-[#0B1F4D]")} />;
  }
  if (variant === "cards") {
    return (
      <ChevronDown
        aria-hidden
        className={cn("size-[22px] shrink-0 text-[#111] transition-transform duration-300 sm:size-7", open && "rotate-180")}
        strokeWidth={1.25}
      />
    );
  }
  if (variant === "article") {
    return <ChevronDown aria-hidden className={cn("size-5 shrink-0 text-black transition-transform duration-300", open && "rotate-180")} />;
  }
  return <ChevronDown aria-hidden className={cn("size-5 shrink-0 text-primary transition-transform duration-300 ease-brand", open && "rotate-180")} />;
}

/**
 * Accessible single-open accordion: each header is a <button aria-expanded>
 * controlling a labelled region. Height animates via CSS grid rows.
 *
 * `columns={2}` splits the items into two independent stacks from md (1024px): the first half on the left, the rest on
 * the right. An expanded answer only pushes down cards in its own column, and the single column on smaller screens
 * keeps the original question order.
 */
export function Accordion({
  items,
  defaultOpen = 0,
  variant = "default",
  columns = 1,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  variant?: Variant;
  columns?: 1 | 2;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  const s = styles[variant];

  // Deep links: `#question-slug` opens and scrolls to that question (also on later hash changes).
  useEffect(() => {
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const i = hash ? items.findIndex((item) => item.anchor === hash) : -1;
      if (i < 0) return;
      setOpen(i);
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
    };
  }, [items]);

  const renderItem = (item: AccordionItem, i: number) => {
    const isOpen = open === i;
    const buttonId = `${base}-btn-${i}`;
    const panelId = `${base}-panel-${i}`;
    return (
      <div key={item.id} id={item.anchor} className={cn("scroll-mt-[var(--header-offset)]", s.item(isOpen))}>
        <h3 className="m-0">
          <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : i)} className={s.button(isOpen)}>
            <span className={s.title}>{item.title}</span>
            <Icon variant={variant} open={isOpen} />
          </button>
        </h3>
        <div id={panelId} role="region" aria-labelledby={buttonId} className={cn("grid transition-[grid-template-rows] duration-300 ease-brand", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="min-w-0 overflow-hidden" inert={!isOpen}>
            <div className={s.body}>{item.content}</div>
          </div>
        </div>
      </div>
    );
  };

  if (columns === 2) {
    const half = Math.ceil(items.length / 2);
    return (
      <div className={cn("grid gap-4 md:grid-cols-2 md:items-start", className)}>
        <div className={cn(s.list, "min-w-0")}>{items.slice(0, half).map((item, j) => renderItem(item, j))}</div>
        <div className={cn(s.list, "min-w-0")}>{items.slice(half).map((item, j) => renderItem(item, half + j))}</div>
      </div>
    );
  }

  return <div className={cn(s.list, className)}>{items.map(renderItem)}</div>;
}
