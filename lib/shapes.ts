/**
 * Shape metadata, CSS particle theme parsing, procedural fallback generators,
 * and binary point-cloud loader for the five decorative Three.js shapes.
 * Decorative art only — no people, animals, prophets or angels, and never sacred text.
 */

export const SHAPE_NAMES = ["Mosque", "Islamic Chat", "Tasbih", "TaqwaForever App", "Crescent & Star"] as const;

export type ShapeIndex = 0 | 1 | 2 | 3 | 4;

/** RGB color channel triplet with integer values clamped to `0..255`. */
export type RgbTriplet = [number, number, number];

/** Runtime particle palette and per-shape ambient glow tints read from CSS custom properties. */
export interface ParticleTheme {
  /** Base gold particle color (`--particle-color-primary`). */
  primary: RgbTriplet;
  /** Highlight color for bright motes (`--particle-color-highlight`). */
  highlight: RgbTriplet;
  /** Accent particle color (`--particle-color-accent`). */
  accent: RgbTriplet;
  /** Per-shape `--glow` RGB triplets for shapes `0` through `4`. */
  glows: [RgbTriplet, RgbTriplet, RgbTriplet, RgbTriplet, RgbTriplet];
}

const DEFAULT_PRIMARY: RgbTriplet = [217, 179, 108];
const DEFAULT_HIGHLIGHT: RgbTriplet = [242, 220, 166];
const DEFAULT_ACCENT: RgbTriplet = [196, 150, 69];

const TFSH_MAGIC = [0x54, 0x46, 0x53, 0x48] as const;
const TFSH_HEADER_BYTES = 16;
const TFSH_VERSION = 1;

type Pt = [number, number, number];

function rand() {
  return Math.random();
}

function gauss() {
  return (rand() + rand() + rand() - 1.5) / 1.5;
}

function zSpread(amount = 0.5) {
  return gauss() * amount;
}

// Each shape is a set of crisp strokes, sampled by length so outlines stay sharp.
type P = [number, number];
type Stroke = P[];

const arc = (cx: number, cy: number, rx: number, ry: number, a0 = 0, a1 = Math.PI * 2, n = 48): Stroke =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });

/** Pointed arch: left foot, up to the apex, down to the right foot. */
function arch(cx: number, foot: number, spring: number, w: number): Stroke {
  const k = w * 0.55;
  const top = Math.acos(k / (w + k));
  const right = arc(cx - k, spring, w + k, w + k, 0, top, 24);
  const left = arc(cx + k, spring, w + k, w + k, Math.PI - top, Math.PI, 24);
  return [[cx - w, foot], ...left.reverse(), ...right.reverse(), [cx + w, foot]];
}

/** Hanging fanous lantern, centred on cx,cy and scaled by k. */
function fanous(cx: number, cy: number, k: number, chainTop: number): Stroke[] {
  const at = (pts: Stroke): Stroke => pts.map(([x, y]) => [cx + x * k, cy + y * k] as P);
  return [
    [
      [cx, chainTop],
      [cx, cy + 0.98 * k],
    ],
    at(arc(0, 0.9, 0.08, 0.08)),
    at(arch(0, 0.45, 0.52, 0.34)),
    at([
      [-0.46, 0.45],
      [0.46, 0.45],
      [0.4, 0.34],
      [-0.4, 0.34],
      [-0.46, 0.45],
    ]),
    at([
      [-0.4, 0.34],
      [-0.55, -0.1],
      [-0.34, -0.68],
      [0.34, -0.68],
      [0.55, -0.1],
      [0.4, 0.34],
    ]),
    at([
      [-0.18, 0.34],
      [-0.25, -0.1],
      [-0.15, -0.68],
    ]),
    at([
      [0.18, 0.34],
      [0.25, -0.1],
      [0.15, -0.68],
    ]),
    at(arch(0, -0.55, -0.05, 0.14)),
    at([
      [-0.34, -0.68],
      [-0.42, -0.82],
      [0.42, -0.82],
      [0.34, -0.68],
    ]),
    at([
      [-0.2, -0.82],
      [0, -1.08],
      [0.2, -0.82],
    ]),
  ];
}

function crescentStrokes(): Stroke[] {
  const outer = arc(0, 0, 1.25, 1.25, 0, Math.PI * 2, 160);
  const inner = arc(0.45, 0.22, 1.0, 1.0, 0, Math.PI * 2, 160);
  const rim = outer.filter(([x, y]) => Math.hypot(x - 0.45, y - 0.22) >= 1.0);
  const bite = inner.filter(([x, y]) => Math.hypot(x, y) <= 1.25);
  const runs: Stroke[] = [];
  for (const pts of [rim, bite]) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.15) runs.push([a, b]);
    }
  }
  return [...runs, ...fanous(0.48, 0.02, 0.42, 1.0)];
}

function tasbihStrokes(): Stroke[] {
  const out: Stroke[] = [arc(0, 0.25, 0.9, 0.95, 0, Math.PI * 2, 96)];
  for (let i = 1; i < 34; i++) {
    const a = -Math.PI / 2 + (i / 34) * Math.PI * 2;
    const x = Math.cos(a) * 0.9,
      y = 0.25 + Math.sin(a) * 0.95;
    out.push(arc(x, y, 0.075, 0.075, 0, Math.PI * 2, 16), arc(x, y, 0.038, 0.038, 0, Math.PI * 2, 10));
  }
  out.push(arc(0, -0.72, 0.13, 0.13), arc(0, -0.97, 0.06, 0.12), [
    [0, -1.09],
    [0, -1.17],
  ]);
  for (let i = -4; i <= 4; i++)
    out.push([
      [0, -1.17],
      [i * 0.055, -1.55 + Math.abs(i) * 0.015],
    ]);
  return out;
}

function mihrabStrokes(): Stroke[] {
  const out = [
    arch(0, -1.2, 0.15, 0.95),
    arch(0, -1.2, 0.15, 0.82),
    arch(0, -1.2, 0.05, 0.56),
    [
      [-1.12, -1.2],
      [-1.12, 1.45],
      [1.12, 1.45],
      [1.12, -1.2],
    ] as Stroke,
    [
      [-1.3, -1.2],
      [1.3, -1.2],
    ] as Stroke,
    [
      [-1.3, -1.3],
      [1.3, -1.3],
    ] as Stroke,
  ];
  for (const x of [-0.69, 0.69])
    out.push(
      [
        [x - 0.17, 0.05],
        [x + 0.17, 0.05],
      ],
      [
        [x - 0.17, -1.05],
        [x + 0.17, -1.05],
      ],
    );
  return [...out, ...fanous(0, 0.12, 0.32, 0.93)];
}

function mosqueStrokes(): Stroke[] {
  const out: Stroke[] = [
    arch(0, -0.15, 0.15, 0.62),
    [
      [-0.72, -0.15],
      [0.72, -0.15],
    ],
    [
      [-0.95, -1.1],
      [-0.95, -0.3],
      [0.95, -0.3],
      [0.95, -1.1],
    ],
    [
      [-1.55, -1.1],
      [1.55, -1.1],
    ],
    arch(0, -1.1, -0.75, 0.24),
    [
      [0, 0.93],
      [0, 1.12],
    ],
    arc(0, 1.24, 0.12, 0.12, Math.PI * 0.35, Math.PI * 1.85, 24),
  ];
  for (const s of [-1, 1]) {
    out.push(
      arch(s * 0.58, -1.1, -0.8, 0.14),
      arch(s * 0.72, -0.3, -0.2, 0.22),
      [
        [s * 1.15 - 0.09, -1.1],
        [s * 1.15 - 0.09, 0.62],
      ],
      [
        [s * 1.15 + 0.09, -1.1],
        [s * 1.15 + 0.09, 0.62],
      ],
      [
        [s * 1.15 - 0.18, 0.2],
        [s * 1.15 + 0.18, 0.2],
      ],
      [
        [s * 1.15 - 0.16, 0.62],
        [s * 1.15 + 0.16, 0.62],
      ],
      arch(s * 1.15, 0.62, 0.72, 0.12),
      [
        [s * 1.15, 0.92],
        [s * 1.15, 1.12],
      ],
    );
  }
  return out;
}

function sampler(strokes: Stroke[]): () => Pt {
  const segs: [P, P][] = [];
  const ends: number[] = [];
  let total = 0;
  for (const s of strokes) {
    for (let i = 1; i < s.length; i++) {
      segs.push([s[i - 1], s[i]]);
      total += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
      ends.push(total);
    }
  }
  return () => {
    const r = rand() * total;
    let lo = 0,
      hi = ends.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] < r) lo = mid + 1;
      else hi = mid;
    }
    const [a, b] = segs[lo];
    const t = rand();
    const spread = rand() < 0.88 ? 0.012 : 0.07; // crisp line plus a soft halo
    return [a[0] + (b[0] - a[0]) * t + gauss() * spread, a[1] + (b[1] - a[1]) * t + gauss() * spread, zSpread(0.1)];
  };
}

// Fallback procedural generators retained for synchronous initialization / fetch errors
const GENERATORS = [crescentStrokes(), tasbihStrokes(), mihrabStrokes(), mosqueStrokes(), fanous(0, 0.05, 1.3, 1.6)].map(sampler);

/**
 * Synchronously generates a fallback 3D point-cloud buffer for a given shape index.
 *
 * @param shape - Shape index (`0` through `4`).
 * @param count - Number of particles to generate.
 * @returns Interleaved `[x, y, z, ...]` coordinates of length `count * 3`.
 */
export function generateShape(shape: ShapeIndex, count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const gen = GENERATORS[shape];
  // Scale so shapes read at a similar visual size on screen
  const scale = 1.8;
  for (let i = 0; i < count; i++) {
    const [x, y, z] = gen();
    out[i * 3] = x * scale;
    out[i * 3 + 1] = y * scale;
    out[i * 3 + 2] = z;
  }
  return out;
}

/**
 * Per-shape background glow tint defaults (golden RGB triplets used by `--glow`).
 */
export const SHAPE_GLOW: Array<[number, number, number]> = [
  [217, 179, 108], // 0: Mosque — gold
  [235, 206, 142], // 1: Islamic Chat — warm champagne gold
  [212, 168, 92], // 2: Tasbih — amber gold
  [242, 220, 166], // 3: TaqwaForever App — light gold
  [228, 188, 114], // 4: Crescent & Star — radiant gold
];

/**
 * Clamps a numeric color channel value to an integer in `[0, 255]`.
 *
 * @param value - Raw numeric channel value.
 * @returns Clamped integer in `0..255`.
 */
function clampByte(value: number): number {
  return Math.min(255, Math.max(0, Math.round(value)));
}

/**
 * Parses a single CSS numeric or percentage RGB channel token into `0..255`.
 *
 * @param token - Raw CSS token (e.g. `"217"`, `"50%"`).
 * @returns Clamped integer channel value, or `null` if invalid.
 */
function parseChannelToken(token: string): number | null {
  const trimmed = token.trim();
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))(%?)$/.exec(trimmed);
  if (!match) return null;
  const num = Number(match[1]);
  if (!Number.isFinite(num)) return null;
  return match[2] === "%" ? clampByte((num / 100) * 255) : clampByte(num);
}

/**
 * Validates a CSS alpha token (number or percentage).
 *
 * @param token - Raw alpha token (e.g. `"0.5"`, `"50%"`).
 * @returns `true` if the token is a valid finite alpha value.
 */
function isValidAlphaToken(token: string): boolean {
  const trimmed = token.trim();
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))%?$/.exec(trimmed);
  if (!match) return false;
  return Number.isFinite(Number(match[1]));
}

/**
 * Internal color parser with bounded `var(--...)` recursion to prevent cycles.
 *
 * @param raw - Raw CSS color string.
 * @param fallback - Fallback RGB triplet when parsing fails.
 * @param resolveVar - Optional callback resolving a CSS custom property name.
 * @param allowVar - Whether `var(--...)` resolution is permitted at this step.
 * @returns Parsed RGB triplet clamped to `0..255`.
 */
function parseCssColorInternal(
  raw: string,
  fallback: RgbTriplet,
  resolveVar: ((name: string) => string) | undefined,
  allowVar: boolean,
): RgbTriplet {
  const trimmed = raw.trim();
  if (!trimmed) return [fallback[0], fallback[1], fallback[2]];

  const varMatch = /^var\(\s*(--[^\s,)]+)\s*(?:,\s*(.+))?\)$/i.exec(trimmed);
  if (varMatch) {
    if (allowVar && resolveVar) {
      const resolved = resolveVar(varMatch[1]).trim();
      if (resolved) {
        return parseCssColorInternal(resolved, fallback, resolveVar, false);
      }
    }
    if (varMatch[2]) {
      return parseCssColorInternal(varMatch[2], fallback, resolveVar, false);
    }
    return [fallback[0], fallback[1], fallback[2]];
  }

  const hex3 = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(trimmed);
  if (hex3) {
    return [
      parseInt(hex3[1] + hex3[1], 16),
      parseInt(hex3[2] + hex3[2], 16),
      parseInt(hex3[3] + hex3[3], 16),
    ];
  }

  const hex6 = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(trimmed);
  if (hex6) {
    return [
      parseInt(hex6[1], 16),
      parseInt(hex6[2], 16),
      parseInt(hex6[3], 16),
    ];
  }

  const rgbFunc = /^rgba?\(\s*([^)]+)\s*\)$/i.exec(trimmed);
  if (rgbFunc) {
    const inner = rgbFunc[1].trim();
    if (inner.includes("/")) {
      const slashParts = inner.split("/");
      if (slashParts.length !== 2) return [fallback[0], fallback[1], fallback[2]];
      const rgbTokens = slashParts[0].trim().split(/\s+/);
      if (rgbTokens.length !== 3 || !isValidAlphaToken(slashParts[1])) {
        return [fallback[0], fallback[1], fallback[2]];
      }
      const r = parseChannelToken(rgbTokens[0]);
      const g = parseChannelToken(rgbTokens[1]);
      const b = parseChannelToken(rgbTokens[2]);
      if (r === null || g === null || b === null) {
        return [fallback[0], fallback[1], fallback[2]];
      }
      return [r, g, b];
    }

    const parts = inner.includes(",") ? inner.split(",") : inner.split(/\s+/);
    if (parts.length !== 3 && !(inner.includes(",") && parts.length === 4)) {
      return [fallback[0], fallback[1], fallback[2]];
    }
    if (parts.length === 4 && !isValidAlphaToken(parts[3])) {
      return [fallback[0], fallback[1], fallback[2]];
    }
    const r = parseChannelToken(parts[0]);
    const g = parseChannelToken(parts[1]);
    const b = parseChannelToken(parts[2]);
    if (r === null || g === null || b === null) {
      return [fallback[0], fallback[1], fallback[2]];
    }
    return [r, g, b];
  }

  const tripletParts = trimmed.split(",");
  if (tripletParts.length === 3) {
    const r = parseChannelToken(tripletParts[0]);
    const g = parseChannelToken(tripletParts[1]);
    const b = parseChannelToken(tripletParts[2]);
    if (r !== null && g !== null && b !== null) {
      return [r, g, b];
    }
  }

  return [fallback[0], fallback[1], fallback[2]];
}

/**
 * Parses a CSS color value or `"r, g, b"` triplet into a clamped `0..255` RGB triplet.
 * Supports one-level `var(--...)` resolution (cycle-safe), `#rgb`, `#rrggbb`,
 * comma- or space-separated `rgb(...)` / `rgba(...)` (including `/ alpha`), and `"r, g, b"`.
 *
 * @param raw - Raw CSS property value to parse.
 * @param fallback - Fallback RGB triplet returned when `raw` is empty or invalid.
 * @param resolveVar - Optional lookup function for resolving CSS custom property references.
 * @returns Parsed RGB triplet with integer channels clamped to `0..255`.
 */
export function parseCssColorToRgb(
  raw: string,
  fallback: RgbTriplet,
  resolveVar?: (name: string) => string,
): RgbTriplet {
  return parseCssColorInternal(raw, fallback, resolveVar, true);
}

/**
 * Builds a default golden {@link ParticleTheme} matching `SHAPE_GLOW` and `app/globals.css`.
 *
 * @returns Fresh default {@link ParticleTheme} instance.
 */
function createDefaultParticleTheme(): ParticleTheme {
  return {
    primary: [...DEFAULT_PRIMARY],
    highlight: [...DEFAULT_HIGHLIGHT],
    accent: [...DEFAULT_ACCENT],
    glows: [
      [...SHAPE_GLOW[0]],
      [...SHAPE_GLOW[1]],
      [...SHAPE_GLOW[2]],
      [...SHAPE_GLOW[3]],
      [...SHAPE_GLOW[4]],
    ],
  };
}

/**
 * Reads particle colors and per-shape ambient glow tints from `:root` CSS custom properties
 * (`--particle-color-primary`, `--particle-color-highlight`, `--particle-color-accent`,
 * and `--particle-glow-0`..`--particle-glow-4`), falling back to golden defaults in SSR or
 * when variables are missing.
 *
 * @returns Resolved {@link ParticleTheme} for Three.js shader uniforms and `--glow`.
 */
export function readParticleTheme(): ParticleTheme {
  const defaults = createDefaultParticleTheme();
  if (typeof window === "undefined" || typeof document === "undefined") {
    return defaults;
  }

  const computed = window.getComputedStyle(document.documentElement);
  const resolveVar = (name: string): string => computed.getPropertyValue(name);

  return {
    primary: parseCssColorToRgb(resolveVar("--particle-color-primary"), defaults.primary, resolveVar),
    highlight: parseCssColorToRgb(resolveVar("--particle-color-highlight"), defaults.highlight, resolveVar),
    accent: parseCssColorToRgb(resolveVar("--particle-color-accent"), defaults.accent, resolveVar),
    glows: [
      parseCssColorToRgb(resolveVar("--particle-glow-0"), defaults.glows[0], resolveVar),
      parseCssColorToRgb(resolveVar("--particle-glow-1"), defaults.glows[1], resolveVar),
      parseCssColorToRgb(resolveVar("--particle-glow-2"), defaults.glows[2], resolveVar),
      parseCssColorToRgb(resolveVar("--particle-glow-3"), defaults.glows[3], resolveVar),
      parseCssColorToRgb(resolveVar("--particle-glow-4"), defaults.glows[4], resolveVar),
    ],
  };
}

/**
 * Fetches and decodes a quantized `.bin` particle shape (`/shapes/shape-{0..4}.bin`)
 * using strict little-endian `DataView` parsing into an interleaved `Float32Array`.
 *
 * @param shape - Shape index (`0` through `4`).
 * @param count - Desired number of particles (wraps `i % pointCount` when `count > pointCount`).
 * @param signal - Optional `AbortSignal` to cancel the underlying network request.
 * @returns Interleaved `[x, y, z, ...]` world-space positions of length `count * 3`.
 * @throws Error if the HTTP response is not OK or the binary header/payload fails validation.
 */
export async function loadShapeData(
  shape: ShapeIndex,
  count: number,
  signal?: AbortSignal,
): Promise<Float32Array> {
  const res = await fetch(`/shapes/shape-${shape}.bin`, { signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch shape ${shape}: HTTP ${res.status}`);
  }

  const buffer = await res.arrayBuffer();
  if (buffer.byteLength < TFSH_HEADER_BYTES) {
    throw new Error(`Shape ${shape} binary header truncated (${buffer.byteLength} bytes)`);
  }

  const view = new DataView(buffer);
  for (let i = 0; i < TFSH_MAGIC.length; i++) {
    if (view.getUint8(i) !== TFSH_MAGIC[i]) {
      throw new Error(`Shape ${shape} binary has invalid magic header`);
    }
  }

  const version = view.getUint32(4, true);
  if (version !== TFSH_VERSION) {
    throw new Error(`Shape ${shape} binary has unsupported version ${version}`);
  }

  const pointCount = view.getUint32(8, true);
  if (pointCount === 0) {
    throw new Error(`Shape ${shape} binary has zero pointCount`);
  }

  const worldMax = view.getFloat32(12, true);
  if (!Number.isFinite(worldMax) || worldMax <= 0) {
    throw new Error(`Shape ${shape} binary has invalid worldMax (${worldMax})`);
  }

  const requiredBytes = TFSH_HEADER_BYTES + pointCount * 4;
  if (buffer.byteLength < requiredBytes) {
    throw new Error(
      `Shape ${shape} binary payload truncated (got ${buffer.byteLength} bytes, expected >= ${requiredBytes})`,
    );
  }

  const targetCount = Math.max(0, Math.floor(count));
  const out = new Float32Array(targetCount * 3);
  for (let i = 0; i < targetCount; i++) {
    const srcIdx = i % pointCount;
    const byteOffset = TFSH_HEADER_BYTES + srcIdx * 4;
    const qx = view.getInt16(byteOffset, true);
    const qy = view.getInt16(byteOffset + 2, true);
    out[i * 3] = (qx / 32767) * worldMax;
    out[i * 3 + 1] = (qy / 32767) * worldMax;
    out[i * 3 + 2] = zSpread(0.1);
  }

  return out;
}
