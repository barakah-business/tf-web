"use client";

import { useEffect, useRef, useState } from "react";

/** Deterministic pseudo-random sequence so server/client renders match. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Soft golden particles behind a step's text (theme-matched, pointer-none).
 * Drift animation only runs while the step is in view (IntersectionObserver
 * toggles .is-active, which also brightens the glow); off-screen = paused.
 * Static (no animation) under prefers-reduced-motion via globals.css.
 */
export default function StepParticles({ seed = 1 }: { seed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setActive(entries[0]?.isIntersecting ?? false),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rand = seeded(seed * 9973 + 17);
  const dots = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${(rand() * 92 + 2).toFixed(1)}%`,
    top: `${(rand() * 88 + 4).toFixed(1)}%`,
    size: 3 + rand() * 5,
    duration: `${7 + rand() * 6}s`,
    delay: `${(-rand() * 8).toFixed(1)}s`,
  }));

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`step-particles pointer-events-none absolute inset-0 overflow-hidden ${active ? "is-active" : ""}`}
    >
      {dots.map((dot) => (
        <span
          key={dot.id}
          className="step-particle"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDuration: dot.duration,
            animationDelay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}
