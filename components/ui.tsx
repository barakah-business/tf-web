import Link from "next/link";
import type { ReactNode } from "react";

/** Gold pill button — scales on hover, arrow slides out and back in. */
export function GoldButton({
  href,
  children,
  outline = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  outline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`gold-btn group inline-flex min-h-11 items-center gap-2 rounded-full px-7 py-3 text-[12px] font-semibold tracking-[0.04em] ${
        outline
          ? "border border-gold text-gold hover:bg-gold hover:text-deep"
          : "bg-gold text-deep hover:bg-goldlight"
      } ${className}`}
    >
      <span>{children}</span>
      <span className="btn-arrow" aria-hidden="true">
        <span className="btn-arrow-track">
          <span className="inline-block w-[1.1em] text-center">→</span>
          <span className="inline-block w-[1.1em] text-center">→</span>
        </span>
      </span>
    </Link>
  );
}

/** Visible placeholder for copy/content that has not been supplied yet. */
export function AddPlaceholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block max-w-full whitespace-normal break-words rounded-sm border border-dashed border-gold/50 bg-gold/5 px-3 py-1 font-body text-[15px] font-normal normal-case tracking-normal text-goldlight ${className}`}
    >
      [ADD: {children}]
    </span>
  );
}

/**
 * Headline with word-mask rise. Pass `accent` to render that word in italic gold.
 * e.g. <Headline text="Build wealth with purpose" accent="purpose" />
 */
export function Headline({
  text,
  accent,
  as: Tag = "h1",
  className = "",
}: {
  text: string;
  accent?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag data-reveal="headline" className={`h-display text-cream ${className}`}>
      {words.map((word, i) => {
        const isAccent = accent && word.toLowerCase().replace(/[^a-z'-]/gi, "") === accent.toLowerCase();
        return (
          <span key={i} className="word-mask">
            <span className={`word-inner ${isAccent ? "italic text-gold" : ""}`}>
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

/** Small title: wipes in left→right from blur. */
export function SmallTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 data-reveal="title" className={`font-display text-2xl font-light text-cream md:text-3xl ${className}`}>
      {children}
    </h2>
  );
}

export function Label({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <p data-reveal="rise" className={`label text-goldlight ${className}`} style={style}>
      {children}
    </p>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <div data-reveal="line" className={`h-px origin-left bg-gold/30 ${className}`} aria-hidden="true" />;
}

/**
 * Paragraph that highlights word-by-word as it scrolls through view: text
 * starts in a readable dimmed cream and each word gains a bold white overlay
 * (opacity only — no layout shift). Rendered fully readable without JS and
 * under prefers-reduced-motion; Motion.tsx drives the scrubbed overlay and
 * honours the Pause animation control.
 */
export function ScrubParagraph({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p data-scrub-words className={`leading-relaxed text-cream/60 ${className}`}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="sw">
            {word}
            <span aria-hidden="true" className="sw-bold">
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

export function Rise({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  return (
    <Tag data-reveal="rise" className={className}>
      {children}
    </Tag>
  );
}
