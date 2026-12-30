"use client";

import { useEffect, useState } from "react";

/**
 * Right-edge rail naming the current section (desktop only).
 * Sections opt in with data-rail="Section name".
 */
export default function Rail() {
  const [current, setCurrent] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-rail]")).filter((s) => {
        const r = s.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      if (!sections.length) {
        setVisible(false);
        return;
      }
      setVisible(true);
      const mid = window.innerHeight * 0.5;
      let active = sections[0].dataset.rail ?? "";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          active = s.dataset.rail ?? active;
          break;
        }
        if (r.top < mid) active = s.dataset.rail ?? active;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t = setTimeout(update, 600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-3 xl:flex"
    >
      <span
        className="text-[12px] font-medium uppercase text-goldlight transition-opacity duration-500"
        style={{ writingMode: "vertical-rl", letterSpacing: "0.18em" }}
      >
        {current}
      </span>
      <span className="h-24 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
    </div>
  );
}
