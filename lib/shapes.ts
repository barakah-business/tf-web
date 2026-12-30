// Procedural point generators for the five decorative shapes.
// Decorative art only — no people, animals, prophets or angels, and never sacred text.

export const SHAPE_NAMES = [
  "Eight-Pointed Star",
  "Crescent",
  "Mihrab Arch",
  "Dome & Minarets",
  "Hanging Lantern",
] as const;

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

// 0 — Eight-pointed star: two overlapping squares (one rotated 45°), no spokes or rings.
// Points sit mostly on the two square outlines so the star silhouette reads clearly,
// with a lighter fill inside both squares.
function star(): Pt {
  const half = 0.82;
  const rot = rand() < 0.5 ? 0 : Math.PI / 4;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  let x: number;
  let y: number;
  if (rand() < 0.68) {
    // On the outline of the chosen square
    const side = Math.floor(rand() * 4);
    const t = rand() * 2 - 1;
    const jitter = gauss() * 0.02;
    if (side === 0) { x = t; y = -half + jitter; }
    else if (side === 1) { x = half + jitter; y = t; }
    else if (side === 2) { x = t; y = half + jitter; }
    else { x = -half + jitter; y = t; }
  } else {
    // Inside the chosen square
    x = (rand() * 2 - 1) * half;
    y = (rand() * 2 - 1) * half;
  }
  return [x * cos - y * sin, x * sin + y * cos, zSpread(0.3)];
}

// 1 — Crescent (big disc minus offset disc)
function crescent(): Pt {
  for (let tries = 0; tries < 40; tries++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 1.0;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    const dx = x - 0.38;
    const dy = y - 0.22;
    if (dx * dx + dy * dy > 0.78 * 0.78) {
      return [x, y, zSpread(0.35)];
    }
  }
  return [0.9, 0, 0];
}

// 2 — Mihrab arch: thick pointed-arch frame with sparse inner dust
function archHalfWidth(y: number, w: number) {
  if (y < 0.25) return w;
  const t = Math.min(1, Math.max(0, (y - 0.25) / 0.95));
  return w * Math.max(0, 1 - Math.pow(t, 1.6));
}

function mihrab(): Pt {
  const y = -1.15 + rand() * 2.35; // -1.15 .. 1.2
  const outer = archHalfWidth(y, 0.85);
  if (rand() < 0.78) {
    // Frame band between outer and inner arch
    const inner = archHalfWidth(y, 0.58);
    const x = inner + rand() * Math.max(0.001, outer - inner);
    return [(rand() < 0.5 ? -1 : 1) * x, y, zSpread(0.3)];
  }
  // Sparse dust inside the niche
  const inner = archHalfWidth(y, 0.58);
  return [(rand() * 2 - 1) * inner, y, zSpread(0.45) - 0.15];
}

// 3 — Dome with minarets
function dome(): Pt {
  const pick = rand();
  if (pick < 0.48) {
    // Dome: upper half-disc, denser near shell
    const a = rand() * Math.PI; // 0..PI upper
    const r = 0.35 + 0.65 * Math.pow(rand(), 0.5);
    return [Math.cos(a) * r * 0.95, -0.15 + Math.sin(a) * r * 0.95, zSpread(0.35)];
  }
  if (pick < 0.58) {
    // Finial spike
    const t = rand();
    return [gauss() * 0.03, 0.8 + t * 0.55, zSpread(0.15)];
  }
  if (pick < 0.8) {
    // Base building band
    return [(rand() * 2 - 1) * 0.98, -1.05 + rand() * 0.75, zSpread(0.35)];
  }
  // Minarets (left / right)
  const side = rand() < 0.5 ? -1 : 1;
  const kind = rand();
  if (kind < 0.7) {
    // Shaft
    return [side * 1.12 + (rand() * 2 - 1) * 0.07, -1.05 + rand() * 1.8, zSpread(0.25)];
  }
  if (kind < 0.85) {
    // Balcony
    return [side * 1.12 + (rand() * 2 - 1) * 0.16, 0.55 + rand() * 0.12, zSpread(0.25)];
  }
  // Conical cap
  const t = rand();
  const half = 0.16 * (1 - t);
  return [side * 1.12 + (rand() * 2 - 1) * half, 0.7 + t * 0.45, zSpread(0.25)];
}

// 4 — Hanging lantern
function lantern(): Pt {
  const pick = rand();
  if (pick < 0.12) {
    // Hanging chain
    return [gauss() * 0.02, 1.45 - rand() * 0.65, zSpread(0.1)];
  }
  if (pick < 0.22) {
    // Top cap + ring
    const a = rand() * Math.PI * 2;
    if (rand() < 0.4) return [Math.cos(a) * 0.16, 0.82 + Math.sin(a) * 0.1, zSpread(0.12)];
    return [(rand() * 2 - 1) * 0.34, 0.68 + rand() * 0.12, zSpread(0.15)];
  }
  if (pick < 0.88) {
    // Lantern body: tapered chamber, denser at edges
    const y = 0.65 - rand() * 1.35; // 0.65 .. -0.7
    const half = 0.42 * (0.72 + 0.28 * Math.sin(Math.min(1, Math.max(0, (y + 0.7) / 1.35)) * Math.PI));
    const edge = rand() < 0.75;
    const x = edge
      ? (rand() < 0.5 ? -1 : 1) * half * (0.8 + rand() * 0.2)
      : (rand() * 2 - 1) * half;
    return [x, y, zSpread(0.3)];
  }
  // Bottom point + drop finial
  const t = rand();
  return [gauss() * 0.05 * (1 - t), -0.7 - t * 0.35, zSpread(0.12)];
}

const GENERATORS = [star, crescent, mihrab, dome, lantern];

export function generateShape(shape: ShapeIndex, count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const gen = GENERATORS[shape];
  // Scale so shapes read at a similar visual size on screen
  const scale = shape === 3 ? 1.55 : 1.8;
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
  [217, 179, 108], // star — gold
  [242, 220, 166], // crescent — light gold
  [47, 166, 122], // mihrab — emerald
  [217, 179, 108], // dome — gold
  [242, 200, 120], // lantern — warm gold
];
