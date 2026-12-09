"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Native <dialog> modal: browser handles focus trapping, ESC and the inert
 * backdrop. Closes itself when the route is hidden by Next's <Activity>.
 *
 * `variant="success"` is the "Thank You!" confirmation: glowing green check with sparkles, soft blue corner washes and a
 * pill "Close" button.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  variant = "default",
  closeLabel = "Close",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  variant?: "default" | "success";
  closeLabel?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useLayoutEffect(() => () => onClose(), [onClose]);

  if (variant === "success") {
    return (
      <dialog
        ref={ref}
        aria-labelledby="modal-title"
        onClose={onClose}
        onClick={(e) => e.target === ref.current && onClose()}
        className="ty-dialog m-auto w-[min(92vw,460px)] overflow-hidden rounded-[28px] border border-white/70 bg-white p-0 shadow-[0_30px_80px_-20px_rgba(11,37,75,.45)] backdrop:bg-[#0B254B]/45 backdrop:backdrop-blur-sm"
      >
        <div className="relative isolate px-6 pt-9 pb-8 text-center xs:px-10">
          {/* Soft blue washes in the corners. */}
          <span aria-hidden className="pointer-events-none absolute -top-16 -left-20 -z-10 size-56 rounded-full bg-[radial-gradient(closest-side,rgba(37,120,202,.18),transparent)]" />
          <span aria-hidden className="pointer-events-none absolute -right-24 -bottom-20 -z-10 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(37,120,202,.2),transparent)]" />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#EAF2FC] to-transparent" />

          <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 rounded-full p-1.5 text-[#2B3A55] transition-colors hover:bg-[#E8F0FD] hover:text-[#0B254B]">
            <X className="size-5" aria-hidden />
          </button>

          {/* Check badge with sparkle dashes either side. */}
          <div className="relative mx-auto grid size-[76px] place-items-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#CFF7E1,#8FE3B6)] shadow-[0_0_0_10px_rgba(52,211,153,.16),0_10px_28px_-6px_rgba(22,163,74,.5)]">
            <span className="grid size-[50px] place-items-center rounded-full bg-white/85 shadow-inner">
              <Check className="size-7 text-[#16A34A]" strokeWidth={3.4} aria-hidden />
            </span>
            {[
              "-left-[46px] top-[10px] -rotate-[50deg]",
              "-left-[52px] top-[34px]",
              "-right-[46px] top-[10px] rotate-[50deg]",
              "-right-[52px] top-[34px]",
            ].map((pos) => (
              <i key={pos} aria-hidden className={`absolute h-[3px] w-[16px] rounded-full bg-[#34D399] ${pos}`} />
            ))}
          </div>

          <h3 id="modal-title" style={{ fontSize: "clamp(32px, 8.5vw, 38px)", lineHeight: 1.15, fontWeight: 800, letterSpacing: "-0.02em" }} className="mt-5 font-[family-name:var(--font-manrope)] text-[#0B254B]">
            {title}
          </h3>
          <div className="mx-auto mt-3 max-w-[390px] text-[16px] leading-[1.55] text-[#1F3350]">{children}</div>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#2D74D6,#134E9E)] px-9 text-[16px] font-medium text-white shadow-[0_10px_22px_-8px_rgba(19,78,158,.75)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {closeLabel}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </dialog>
    );
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,440px)] rounded-panel bg-white p-0 shadow-panel backdrop:bg-navy/50 backdrop:backdrop-blur-sm"
    >
      <div className="relative px-8 pt-10 pb-8 text-center">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 rounded-full p-2 text-muted hover:bg-surface hover:text-ink">
          <X className="size-5" aria-hidden />
        </button>
        <h3 id="modal-title" className="type-h3 text-navy">
          {title}
        </h3>
        <div className="type-body mt-3 text-body">{children}</div>
      </div>
    </dialog>
  );
}
