"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
export function toArabicIndic(n: number) {
  return String(n)
    .split("")
    .map((d) => ARABIC_INDIC[Number(d)] ?? d)
    .join("");
}

export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visited = false;
    try {
      visited = sessionStorage.getItem("tf-visited") === "1";
    } catch {
      visited = false;
    }

    const finish = () => {
      try {
        sessionStorage.setItem("tf-visited", "1");
      } catch {
        /* private mode — loader simply shows again next visit */
      }
      window.dispatchEvent(new Event("tf:loader-done"));
      setGone(true);
    };

    if (visited || reduced) {
      finish();
      return;
    }

    const el = ref.current;
    const counter = countRef.current;
    if (!el || !counter) {
      finish();
      return;
    }

    const state = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(state, {
      v: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        counter.textContent = toArabicIndic(Math.round(state.v));
      },
    }).to(
      el,
      {
        yPercent: -100,
        duration: 0.95,
        ease: "expo.out",
      },
      "+=0.08"
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <>
      {/* Without JavaScript the loader must never block the page. */}
      <noscript>
        <style>{`[data-loader]{display:none!important}`}</style>
      </noscript>
      <div
      ref={ref}
      data-loader
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-end justify-between bg-deep px-6 pb-8 md:px-12 md:pb-10"
      style={{ backgroundColor: "#020A08" }}
    >
      <div className="font-display text-2xl font-light tracking-wide text-cream md:text-3xl">
        Taqwaa<span className="italic text-gold">Forever</span>
      </div>
      <span
        ref={countRef}
        lang="ar"
        dir="rtl"
        className="arabic leading-none text-gold"
        style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", fontWeight: 400 }}
      >
        {toArabicIndic(0)}
      </span>
      </div>
    </>
  );
}
