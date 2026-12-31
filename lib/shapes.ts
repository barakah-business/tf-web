// Procedural point generators for the five decorative shapes.
// Decorative art only — no people, animals, prophets or angels, and never sacred text.

export const SHAPE_NAMES = ["Crescent & Lantern", "Tasbih", "Mihrab", "Mosque", "Fanous"] as const;

export type ShapeIndex = 0 | 1 | 2 | 3 | 4;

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

// 0 crescent with lantern, 1 tasbih, 2 mihrab with lamp, 3 mosque, 4 fanous
const GENERATORS = [crescentStrokes(), tasbihStrokes(), mihrabStrokes(), mosqueStrokes(), fanous(0, 0.05, 1.3, 1.6)].map(sampler);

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

// Per-shape background glow tint (RGB triplet used by the fixed radial glow)
export const SHAPE_GLOW: Array<[number, number, number]> = [
  [217, 179, 108], // crescent — gold
  [242, 220, 166], // tasbih — light gold
  [47, 166, 122], // mihrab — emerald
  [217, 179, 108], // dome — gold
  [242, 200, 120], // lantern — warm gold
];
