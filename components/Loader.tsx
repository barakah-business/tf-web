"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const TARGET = 786;
const COUNT_SECONDS = 3.2;

/** Faint overlapping-circles geometric pattern tile (160px desktop / 110px phone). */
function LoaderPattern({ id, size, className }: { id: string; size: number; className?: string }) {
  const c = size / 2;
  const r = size * 0.34;
  const circles: Array<[number, number]> = [
    [c, c],
    [0, 0],
    [size, 0],
    [0, size],
    [size, size],
    [c, 0],
    [c, size],
    [0, c],
    [size, c],
  ];
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#D9B36C" strokeWidth="1">
            {circles.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.05" />
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(3, "0");
const toUrdu = (s: string) => s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export default function Loader() {
  const sheet = useRef<HTMLDivElement>(null);
  const english = useRef<HTMLSpanElement>(null);
  const urdu = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: 0 };
    const finish = () => {
      window.dispatchEvent(new Event("tf:loader-done"));
      setGone(true);
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.to(state, {
      v: TARGET,
      duration: reduced ? 0.6 : COUNT_SECONDS,
      ease: "power2.inOut",
      onUpdate: () => {
        const text = pad(Math.round(state.v));
        if (english.current) english.current.textContent = text;
        if (urdu.current) urdu.current.textContent = toUrdu(text);
      },
    }).to(sheet.current, reduced ? { autoAlpha: 0, duration: 0.2 } : { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, "+=0.4");

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <noscript>
        <style>{`[data-loader]{display:none!important}`}</style>
      </noscript>
      <div
        ref={sheet}
        data-loader
        aria-hidden="true"
        className="fixed inset-0 z-[100] flex flex-col items-start justify-end gap-6 overflow-hidden px-6 pb-8 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10"
        style={{
          backgroundColor: "#04120E",
          backgroundImage: "radial-gradient(ellipse 80% 65% at 50% 38%, #0A3B28 0%, #04120E 72%)",
        }}
      >
        <LoaderPattern id="tf-loader-circles-desktop" size={160} className="pointer-events-none absolute inset-0 hidden md:block" />
        <LoaderPattern id="tf-loader-circles-phone" size={110} className="pointer-events-none absolute inset-0 md:hidden" />
        <Image src="/logo-golden.png" alt="" width={413} height={609} priority className="relative z-10 h-20 w-auto md:h-24" />
        <div className="relative z-10 flex items-end gap-8 self-end text-gold tabular-nums" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.2 }}>
          <span ref={english} lang="en" className="font-light" style={{ fontFamily: "var(--font-display)" }}>
            000
          </span>
          <span ref={urdu} lang="ur" dir="ltr" style={{ fontFamily: "var(--font-arabic)" }}>
            ۰۰۰
          </span>
        </div>
      </div>
    </>
  );
}
