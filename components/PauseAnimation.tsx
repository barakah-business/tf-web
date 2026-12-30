"use client";

import { useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const isReducedMotion = () => window.matchMedia(QUERY).matches;

/**
 * Visible control that pauses particle motion.
 * Dispatches a window event ParticleField listens to; scroll/navigation are unaffected.
 */
export default function PauseAnimation() {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, isReducedMotion, () => false);

  if (reducedMotion) return null;

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    window.dispatchEvent(new CustomEvent("tf:animation-pause", { detail: { paused: next } }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className="fixed bottom-4 right-4 z-[70] inline-flex min-h-11 items-center rounded-full border border-gold/40 bg-ink/85 px-4 py-2 text-[12px] font-medium text-cream backdrop-blur transition-colors hover:border-gold hover:text-goldlight"
    >
      {paused ? "Play animation" : "Pause animation"}
    </button>
  );
}
