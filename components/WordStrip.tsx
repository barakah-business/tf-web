"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Large words that slide with the scroll and lean with its speed.
 * Arabic words are solid gold, English words are outlined italic.
 * NOTE: never place Quran, hadith or the names of Allah in this strip.
 */
export default function WordStrip({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const skew = gsap.quickTo(track.current, "skewX", { duration: 0.6, ease: "power3" });
      const settle = gsap.delayedCall(0.15, () => skew(0)).pause();
      gsap.fromTo(
        track.current,
        { xPercent: reverse ? -30 : 0 },
        {
          xPercent: reverse ? 0 : -30,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            onUpdate: (self) => {
              skew(gsap.utils.clamp(-14, 14, self.getVelocity() / -260));
              settle.restart(true);
            },
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, [reverse]);

  return (
    <div ref={root} aria-hidden="true" className="relative flex h-[34vh] min-h-44 items-center overflow-hidden">
      <div ref={track} className="flex w-max shrink-0 items-center whitespace-nowrap will-change-transform">
        {[...words, ...words, ...words].map((word, i) => {
          const arabic = /[\u0600-\u06FF]/.test(word);
          return (
            <Fragment key={i}>
              <span
                lang={arabic ? "ar" : "en"}
                dir={arabic ? "rtl" : "ltr"}
                className={arabic ? "text-gold" : "strip-outline font-light italic"}
                style={{
                  fontFamily: arabic ? "var(--font-arabic)" : "var(--font-display)",
                  fontSize: "clamp(3.2rem, 9vw, 8.5rem)",
                  lineHeight: 1.6,
                }}
              >
                {word}
              </span>
              <span className="mx-[3vw] inline-block h-2 w-2 rotate-45 bg-emerald" />
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
