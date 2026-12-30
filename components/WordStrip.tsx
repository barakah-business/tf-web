"use client";

import { Fragment } from "react";

/**
 * 34vh band of alternating solid gold and outlined italic words,
 * separated by small diamonds. Moves with scroll and leans with scroll speed
 * (handled in Motion). Duplicate the list for a seamless-feeling track.
 * NOTE: never place sacred text in this strip.
 */
export default function WordStrip({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const row = [...words, ...words];
  return (
    <section
      data-word-strip
      {...(reverse ? { "data-strip-reverse": true } : {})}
      aria-hidden="true"
      className="relative flex items-center overflow-hidden"
      style={{ height: "34vh" }}
    >
      <div
        data-strip-track
        className="flex w-max items-center whitespace-nowrap will-change-transform"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {row.map((word, i) => (
          <Fragment key={i}>
            <span
              className={i % 2 === 0 ? "font-light text-gold" : "strip-outline font-light italic"}
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: 1 }}
            >
              {word}
            </span>
            <span
              className="mx-8 inline-block rotate-45 bg-emerald md:mx-12"
              style={{ width: 9, height: 9 }}
            />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
