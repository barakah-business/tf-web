"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const TARGET = 786;
const COUNT_SECONDS = 3.2;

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
        className="fixed inset-0 z-[100] flex flex-col items-start justify-end gap-6 px-6 pb-8 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10"
        style={{ backgroundColor: "#020A08" }}
      >
        <Image src="/logo.png" alt="" width={3600} height={1398} priority className="h-12 w-auto md:h-14" />
        <div className="flex items-end gap-8 self-end text-gold tabular-nums" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.2 }}>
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
