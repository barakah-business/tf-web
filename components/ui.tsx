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

/** Brand-green WhatsApp pill button — icon, label and arrow slide, like GoldButton. */
export function WhatsAppButton({
  href,
  children,
  className = "",
  target,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`gold-btn group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-[12px] font-semibold tracking-[0.04em] text-[#052e22] transition-colors hover:bg-[#1eb85a] ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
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
  accentClassName = "text-gold",
  as: Tag = "h1",
  className = "",
}: {
  text: string;
  accent?: string;
  accentClassName?: string;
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
            <span className={`word-inner ${isAccent ? `italic ${accentClassName}` : ""}`}>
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
 * Paragraph that reveals word-by-word as it scrolls through view: a single
 * text layer whose colour sweeps muted gold -> white in reading order
 * (Motion.tsx, scrubbed and reversible). Colour-only animation, so metrics
 * never change; word spans keep normal spaces for wrapping/screen readers.
 * Fully gold (readable) without JS; white under prefers-reduced-motion.
 */
export function ScrubParagraph({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p data-scrub-words className={`leading-relaxed text-mutedgold ${className}`}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="sw">{word}</span>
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

/**
 * Recognizable WhatsApp glyph used beside WhatsApp links and buttons.
 */
export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L.04 24l6.28-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.41Zm-8.46 18.31h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.63-.24-.37a9.88 9.88 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.87-9.92 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
