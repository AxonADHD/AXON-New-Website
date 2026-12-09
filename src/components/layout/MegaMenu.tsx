"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { NavItem } from "@/content/nav";
import { cn } from "@/lib/utils";
import { NavIcon } from "./NavIcon";

type MegaItem = Extract<NavItem, { kind: "mega" }>;

/**
 * White mega panel positioned against the header bar (Header.tsx) and centred on it, capped at 1320px with
 * 16px side margins so it never stretches across the full-bleed top-of-page bar; in the floating pill (≤1340px)
 * it sits just inside the pill's edges. Compact: link list on the left, a divider, and the featured card (image beside text) on the right.
 */
export function MegaMenu({ item, id, onNavigate }: { item: MegaItem; id: string; onNavigate: () => void }) {
  // Hovering or focusing a link that carries its own preview swaps the right-hand card; leaving the list returns to the default.
  const [active, setActive] = useState<number | null>(null);
  // Every menu uses one stacked column of links (each item directly under the previous) and the wider preview card, like Services.
  const stacked = true;
  const featured = (active !== null ? item.links[active]?.featured : undefined) ?? item.featured;
  return (
    <div id={id} className="mega-in absolute inset-x-0 top-full z-50 mx-auto w-[min(1320px,calc(100%-32px))] rounded-[20px] border border-[#D7E5F3] bg-[#F4F8FC] px-6 py-9 shadow-panel">
      {/* Links | divider | featured card (image beside its text). One fixed height for every menu, and both the link list and the
          card start at the top, so Services (3 links), Referral and Resources (2 links) share exactly the same top spacing. */}
      <div className="grid min-h-[236px] grid-cols-[minmax(0,1fr)_1px_minmax(0,1.35fr)] gap-7" onMouseLeave={() => setActive(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setActive(null)}>
        <div className="self-start">
          <p className="mb-1 px-3 text-[12px] font-bold tracking-[0.09em] text-muted uppercase">{item.eyebrow}</p>
          <ul className={cn("grid content-start gap-x-[18px] gap-y-1", stacked ? "grid-cols-1" : "grid-flow-col grid-cols-2 grid-rows-2")}>
            {item.links.map((link, i) => (
              <li key={link.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <Link
                  href={link.href}
                  onNavigate={onNavigate}
                  className="group flex items-center gap-3.5 rounded-[14px] px-3 py-2.5 transition-colors hover:bg-[#E8F2FF] focus-visible:bg-[#E8F2FF]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[rgba(37,120,202,.12)] text-brand shadow-[inset_0_0_0_1px_rgba(37,120,202,.1)] transition-[transform,background-color] duration-200 ease-brand group-hover:scale-[1.06] group-hover:bg-[rgba(37,120,202,.2)]">
                    <NavIcon name={link.icon} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[16px] leading-[1.25] font-bold text-ink-menu group-hover:text-brand">{link.label}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[14px] leading-[1.4] text-muted">{link.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <span aria-hidden className="w-px bg-[#D7E5F3]" />
        {/* Every image gets the same 16:9 box (the menu photos range from 3:2 to 2:1, so only their very edges trim). */}
        <div className="flex items-start gap-5 self-start pt-1">
          <div className="relative aspect-video w-[46%] shrink-0 overflow-hidden rounded-[14px] bg-white shadow-[0_10px_24px_rgba(15,27,46,.12)]">
            <Image key={featured.image.src} src={featured.image.src} alt={featured.image.alt} width={featured.image.width} height={featured.image.height} sizes="(min-width: 1320px) 300px, 24vw" className="size-full object-cover object-center" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="mb-2 text-[20px] leading-[1.25] font-bold text-ink-menu">{featured.title}</p>
            <p className="mb-3.5 line-clamp-3 text-[16px] leading-[1.55] text-muted">{featured.text}</p>
            <Link href={featured.cta.href} onNavigate={onNavigate} className="group/feat inline-flex items-center gap-1.5 text-[16px] font-bold text-brand hover:text-primary-hover">
              {featured.cta.label}
              <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-200 ease-brand group-hover/feat:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
