"use client"; // Error boundaries must be Client Components.

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Headset, House, Mail, RotateCw } from "lucide-react";
import { Container } from "@/components/ui/Container";

const NAVY = "text-[#0A2A5E]";
const primaryBtn =
  "inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#015EA7] px-8 text-[16px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(1,94,167,.6)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#015EA7]";

/**
 * Shown inside the site's header and footer when a page fails to render (e.g. the blog cannot reach WordPress for a post it
 * has never cached). Same look as the 404 page. `retry` re-renders the page, which often works once the cause has passed.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Server errors arrive without their message; the digest matches the entry in the server logs.
    console.error(error);
  }, [error]);

  return (
    <section
      className="-mt-[var(--header-height)] overflow-hidden bg-[linear-gradient(108deg,#dfeaf4_19.84%,hsla(0,0%,100%,0.2)_62.33%)] pt-[calc(var(--header-height)+32px)] pb-12 sm:pb-16 lg:pt-[calc(var(--header-height)+48px)]"
      aria-labelledby="error-title"
    >
      <Container>
        <div className="max-w-[760px] py-6 sm:py-10">
          <h1 id="error-title" className={`text-[clamp(30px,5vw,52px)] leading-[1.15] font-bold tracking-[-0.02em] ${NAVY}`}>
            Something Went Wrong
          </h1>
          <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#1F2D4A] sm:text-[20px]">
            This page could not be loaded right now. Please try again in a moment.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 xs:flex-row xs:items-center xs:gap-10">
            <button type="button" onClick={() => retry()} className={`${primaryBtn} cursor-pointer`}>
              <RotateCw aria-hidden className="size-5" />
              Try Again
            </button>
            <Link
              href="/"
              className={`group inline-flex items-center gap-3 text-[16px] font-semibold sm:text-[18px] ${NAVY} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#015EA7]`}
            >
              <House aria-hidden className="size-5" />
              <span className="border-b-2 border-[#0A2A5E] pb-1">Go Back Home</span>
              <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start gap-5 rounded-[28px] bg-[#E0EDFE] px-5 py-6 sm:mt-10 sm:flex-row sm:items-center sm:gap-6 sm:px-8 lg:px-12">
          <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-[#074D97] text-white sm:size-16">
            <Headset className="size-7 sm:size-8" strokeWidth={1.8} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className={`text-[20px] leading-tight font-bold sm:text-[24px] ${NAVY}`}>Need Help?</h2>
            <p className="mt-1 text-[15px] leading-snug text-[#1F2D4A] sm:text-[17px]">If the problem continues, feel free to contact our support team.</p>
          </div>
          <span aria-hidden className="hidden h-14 w-px shrink-0 bg-[#9BB3D4] lg:block" />
          <Link
            href="/#contact"
            className="inline-flex h-14 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#043C83] px-8 text-[16px] font-semibold text-white transition-[filter] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#043C83] sm:w-auto"
          >
            <Mail aria-hidden className="size-5" />
            Contact Us
            <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
