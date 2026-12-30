"use client";

import { usePathname } from "next/navigation";

const GOLD = "#D9B36C";

/** Points of a square outline (half-side s) centred at cx,cy, rotated by `rot` radians. */
function squarePoints(cx: number, cy: number, s: number, rot: number): string {
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  return [
    [-s, -s],
    [s, -s],
    [s, s],
    [-s, s],
  ]
    .map(([x, y]) => `${(cx + x * cos - y * sin).toFixed(1)},${(cy + x * sin + y * cos).toFixed(1)}`)
    .join(" ");
}

/** Eight-pointed star = two overlapping squares, centred at cx,cy. */
function star8(cx: number, cy: number, s: number) {
  return (
    <>
      <polygon points={squarePoints(cx, cy, s, 0)} />
      <polygon points={squarePoints(cx, cy, s, Math.PI / 4)} />
    </>
  );
}

function diamond(cx: number, cy: number, r: number): string {
  return `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
}

/**
 * Seamless star-and-cross tile for one breakpoint size.
 * Stars sit at the tile centre and corners (quarter stars wrap seamlessly);
 * small diamonds at edge midpoints form the cross lattice between them.
 */
function TileSvg({ id, size, className }: { id: string; size: number; className?: string }) {
  const s = size * 0.165;
  const d = size * 0.094;
  const c = size / 2;
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={GOLD} strokeWidth="1">
            {star8(c, c, s)}
            {star8(0, 0, s)}
            {star8(size, 0, s)}
            {star8(0, size, s)}
            {star8(size, size, s)}
            <polygon points={diamond(c, 0, d)} />
            <polygon points={diamond(c, size, d)} />
            <polygon points={diamond(0, c, d)} />
            <polygon points={diamond(size, c, d)} />
            <polygon points={diamond(c, c, d * 0.45)} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.1" />
    </svg>
  );
}

/** Narrow arabesque vine strip for page sides (desktop only). */
function VineStrip({ side }: { side: "left" | "right" }) {
  const id = `tf-vine-${side}`;
  return (
    <svg
      aria-hidden="true"
      className={`absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} hidden h-full w-7 lg:block`}
      width="28"
      height="100%"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="28" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={GOLD} strokeWidth="1" opacity="0.22">
            <path d="M14 0 C26 24 2 48 14 72 C20 84 14 92 14 96" />
            <polygon points={diamond(14, 24, 5)} />
            <polygon points={diamond(14, 72, 5)} />
            <circle cx="14" cy="48" r="2.5" />
          </g>
        </pattern>
      </defs>
      <rect width="28" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Fixed geometric background (shared layout, behind the particles).
 * Currently gated to the Home page for review — remove the pathname gate
 * to apply the base pattern on every page.
 */
export default function IslamicBackground() {
  const pathname = usePathname();
  if (pathname !== "/") return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Committed gradient: deep green centre to near-black edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 38%, #0A3B28 0%, #04120E 72%)",
        }}
      />
      <TileSvg id="tf-tile-desktop" size={160} className="absolute inset-0 hidden md:block" />
      <TileSvg id="tf-tile-phone" size={110} className="absolute inset-0 md:hidden" />
      {/* Soft dark mask: fades the pattern out behind centred text */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 55% at 50% 42%, rgba(4,18,14,0.55) 0%, rgba(4,18,14,0) 78%)",
        }}
      />
      <VineStrip side="left" />
      <VineStrip side="right" />
    </div>
  );
}

/** Large 8/16-point rosette (hero). */
export function Rosette({ className = "" }: { className?: string }) {
  const cx = 200;
  const cy = 200;
  const ring = (r: number, inner: number, count: number) =>
    Array.from({ length: count * 2 }, (_, i) => {
      const rad = (i / (count * 2)) * Math.PI * 2;
      const rr = i % 2 === 0 ? r : inner;
      return `${(cx + Math.cos(rad) * rr).toFixed(1)},${(cy + Math.sin(rad) * rr).toFixed(1)}`;
    }).join(" ");
  const diamonds = Array.from({ length: 8 }, (_, i) => {
    const rad = (i / 8) * Math.PI * 2;
    return diamond(cx + Math.cos(rad) * 132, cy + Math.sin(rad) * 132, 9);
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={className} fill="none" stroke={GOLD} strokeWidth="1">
      <g opacity="0.32">
        <circle cx={cx} cy={cy} r="192" />
        <polygon points={ring(192, 158, 16)} />
        <circle cx={cx} cy={cy} r="150" />
        {star8(cx, cy, 104)}
        <circle cx={cx} cy={cy} r="72" />
        {diamonds.map((points, i) => (
          <polygon key={i} points={points} />
        ))}
        <polygon points={diamond(cx, cy, 26)} />
        <circle cx={cx} cy={cy} r="4" fill={GOLD} stroke="none" />
      </g>
    </svg>
  );
}

/** Row of pointed mihrab arches — thin section divider. */
export function ArchDivider() {
  const arches = Array.from({ length: 16 }, (_, i) => {
    const x = i * 75;
    return `M${x} 48 L${x} 22 Q${x} 9 ${x + 28} 2 Q${x + 56} 9 ${x + 56} 22 L${x + 56} 48`;
  });
  return (
    <div aria-hidden="true" className="pointer-events-none relative overflow-hidden px-2">
      <svg viewBox="0 0 1200 48" preserveAspectRatio="none" className="block h-12 w-full" fill="none" stroke={GOLD} strokeWidth="1">
        <g opacity="0.3">
          <line x1="0" y1="47.5" x2="1200" y2="47.5" />
          {arches.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/** Hanging lanterns + small crescent for the closing section. Still, decorative. */
export function ClosingLanterns() {
  const lanterns = [
    { x: 880, top: 58 },
    { x: 1012, top: 96 },
    { x: 1128, top: 44 },
  ];
  const body = (x: number, top: number) =>
    `${x - 20},${top + 20} ${x + 20},${top + 20} ${x + 27},${top + 44} ${x + 12},${top + 74} ${x},${top + 88} ${x - 12},${top + 74} ${x - 27},${top + 44}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 260"
      preserveAspectRatio="xMidYMin slice"
      className="block h-56 w-full md:h-64"
      fill="none"
      stroke={GOLD}
      strokeWidth="1"
    >
      <g opacity="0.45">
        {lanterns.map(({ x, top }) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={top} />
            <circle cx={x} cy={top + 6} r="5" />
            <polygon points={`${x - 14},${top + 12} ${x + 14},${top + 12} ${x + 20},${top + 20} ${x - 20},${top + 20}`} />
            <polygon points={body(x, top)} />
            <line x1={x} y1={top + 20} x2={x} y2={top + 88} />
            <polygon points={diamond(x, top + 100, 6)} />
          </g>
        ))}
        <path
          d="M1092 18 A24 24 0 1 0 1092 66 A18 18 0 1 1 1092 18 Z"
          fill={GOLD}
          stroke="none"
          opacity="0.6"
          transform="translate(0,-2)"
        />
      </g>
    </svg>
  );
}

/** Dome-and-minarets skyline silhouette for the footer (Home preview). */
export function DomeSkyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 140"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none block h-28 w-full md:h-36"
      fill="#04120E"
      stroke={GOLD}
      strokeWidth="1"
    >
      <g opacity="0.9">
        <path
          strokeOpacity="0.35"
          d="M0 140 V104 H180 V92 H196 V58 L202 46 L208 58 V92 H224 V104 H430 V118 H470 V96 C470 62 520 44 560 34 C575 30 585 22 592 10 L600 2 L608 10 C615 22 625 30 640 34 C680 44 730 62 730 96 V118 H770 V104 H976 V92 H992 V58 L998 46 L1004 58 V92 H1020 V104 H1200 V140 Z"
        />
        <line x1="600" y1="2" x2="600" y2="-2" strokeOpacity="0.35" />
        <circle cx="600" cy="0" r="0" fill="none" stroke="none" />
      </g>
    </svg>
  );
}
