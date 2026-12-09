"use client";

import { useEffect, useState } from "react";

/**
 * In-page nav shared by both landing-page headers, so hover and active styling are identical. The link whose section is
 * under the header (scroll-spy) is marked `aria-current="true"` and gets the same light-blue pill + brand colour as hover.
 */
export function LpNavLinks({ items }: { items: { label: string; href: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = items.map((i) => i.href.replace(/^#/, ""));
    let raf = 0;
    const update = () => {
      raf = 0;
      // A section counts once its top has passed 40% of the way down the viewport; the last one passed wins.
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      // Past the last section (footer) nothing is current.
      const last = document.getElementById(ids[ids.length - 1]);
      if (last && last.getBoundingClientRect().bottom < 0) current = "";
      setActive(current);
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
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <ul className="flex items-stretch gap-1 font-sans xl:gap-2">
      {items.map((item) => (
        <li key={item.href} className="flex items-center">
          <a
            href={item.href}
            aria-current={active === item.href ? "true" : undefined}
            className="rounded-pill px-2 py-1.5 text-[14.5px] leading-[1.2] font-normal whitespace-nowrap text-ink-menu transition-colors duration-200 hover:bg-[#E8F0FD] hover:text-brand aria-[current=true]:bg-[#E8F0FD] aria-[current=true]:text-brand xl:px-3 xl:text-[16px]"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
