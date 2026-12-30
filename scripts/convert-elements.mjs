import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SHAPE_COUNT = 5;
const DEFAULT_INPUT_DIR = "E:\\Barakah-buisness-Communications\\WEBSITE ELEMENTS";
const DEFAULT_POINT_COUNT = 90000;
const DEFAULT_RASTER_SIZE = 1024;
const TARGET_HALF_EXTENT = 2.65;
const WORLD_MAX = 4.0;
const BINARY_VERSION = 1;
const HEADER_BYTES = 16;
const SEED_BASE = 0x54465348; // "TFSH"

const PREVIEW_BG = [4, 18, 14]; // #04120E
const PREVIEW_GOLD_PRIMARY = [217, 179, 108]; // #D9B36C
const PREVIEW_GOLD_HIGHLIGHT = [242, 220, 166]; // #F2DCA6

/**
 * Clamp a numeric value to the inclusive range [min, max].
 *
 * @param {number} value - Input value to clamp.
 * @param {number} min - Lower inclusive bound.
 * @param {number} max - Upper inclusive bound.
 * @returns {number} Clamped value within [min, max].
 */
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

/**
 * Create a deterministic seeded pseudo-random number generator (Mulberry32).
 *
 * @param {number} seed - 32-bit unsigned integer seed.
 * @returns {() => number} Function returning uniform floats in [0, 1).
 */
function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Parse CLI arguments for the SVG-to-binary shape conversion script.
 *
 * @param {string[]} argv - Raw process arguments (excluding node and script path).
 * @param {string} defaultOutDir - Default output directory for `.bin` files.
 * @returns {{
 *   inputDir: string,
 *   outDir: string,
 *   previewDir: string | null,
 *   count: number,
 *   size: number
 * }} Parsed configuration object.
 */
function parseCliArgs(argv, defaultOutDir) {
  let inputDir = DEFAULT_INPUT_DIR;
  let outDir = defaultOutDir;
  let previewDir = null;
  let count = DEFAULT_POINT_COUNT;
  let size = DEFAULT_RASTER_SIZE;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--input-dir" && i + 1 < argv.length) {
      inputDir = argv[++i];
    } else if (arg === "--out-dir" && i + 1 < argv.length) {
      outDir = argv[++i];
    } else if (arg === "--preview-dir" && i + 1 < argv.length) {
      previewDir = argv[++i];
    } else if (arg === "--count" && i + 1 < argv.length) {
      count = Number.parseInt(argv[++i], 10);
    } else if (arg === "--size" && i + 1 < argv.length) {
      size = Number.parseInt(argv[++i], 10);
    } else {
      throw new Error(`Unknown or incomplete CLI argument: ${arg}`);
    }
  }

  if (!Number.isInteger(count) || count <= 0) {
    throw new Error(`Invalid --count value: ${count}`);
  }
  if (!Number.isInteger(size) || size < 64) {
    throw new Error(`Invalid --size value: ${size}`);
  }

  return { inputDir, outDir, previewDir, count, size };
}

/**
 * Rasterize an SVG file onto an opaque white square canvas using sharp.
 *
 * @param {string} svgPath - Absolute path to the source SVG file.
 * @param {number} size - Square output width and height in pixels.
 * @returns {Promise<{ data: Buffer, width: number, height: number, channels: number }>} Raw pixel buffer and dimensions.
 */
async function rasterizeSvg(svgPath, size) {
  const { data, info } = await sharp(svgPath, { limitInputPixels: false })
    .flatten({ background: "#ffffff" })
    .resize(size, size, { fit: "contain", background: "#ffffff" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  return {
    data,
    width: info.width,
    height: info.height,
    channels: info.channels,
  };
}

/**
 * Compute per-pixel edge-boosted sampling weights and tight foreground bounds.
 *
 * @param {Buffer} data - Raw RGB/RGBA pixel buffer.
 * @param {number} width - Image width in pixels.
 * @param {number} height - Image height in pixels.
 * @param {number} channels - Number of color channels per pixel.
 * @returns {{
 *   weights: Float64Array,
 *   minX: number,
 *   maxX: number,
 *   minY: number,
 *   maxY: number,
 *   totalWeight: number
 * }} Pixel sampling weights, tight bounding box, and cumulative weight sum.
 */
function computeSamplingWeights(data, width, height, channels) {
  const pixelCount = width * height;
  const darkness = new Float32Array(pixelCount);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const offset = p * channels;
      const r = data[offset];
      const g = data[offset + 1];
      const b = data[offset + 2];
      const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const d = clamp(1 - luma, 0, 1);
      darkness[p] = d < 0.05 ? 0 : d;
    }
  }

  const weights = new Float64Array(pixelCount);
  let minX = width;
  let maxX = -1;
  let minY = height;
  let maxY = -1;
  let totalWeight = 0;

  for (let y = 0; y < height; y++) {
    const yUp = y > 0 ? y - 1 : 0;
    const yDown = y < height - 1 ? y + 1 : height - 1;

    for (let x = 0; x < width; x++) {
      const xLeft = x > 0 ? x - 1 : 0;
      const xRight = x < width - 1 ? x + 1 : width - 1;
      const p = y * width + x;
      const d = darkness[p];
      const e =
        Math.abs(darkness[y * width + xRight] - darkness[y * width + xLeft]) +
        Math.abs(darkness[yDown * width + x] - darkness[yUp * width + x]);

      const w = d >= 0.05 || e > 0.08 ? Math.pow(d, 0.85) + 2.0 * e : 0;
      weights[p] = w;

      if (w > 0) {
        totalWeight += w;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (totalWeight <= 0 || maxX < minX || maxY < minY) {
    throw new Error("No foreground pixels detected after rasterization.");
  }

  return { weights, minX, maxX, minY, maxY, totalWeight };
}

/**
 * Sample upright centered world-space (x, y) particle coordinates using weighted CDF sampling
 * and apply a deterministic Fisher-Yates shuffle so any prefix slice stays uniform.
 *
 * @param {Float64Array} weights - Per-pixel sampling weights.
 * @param {number} width - Image width in pixels.
 * @param {number} height - Image height in pixels.
 * @param {{ minX: number, maxX: number, minY: number, maxY: number }} bounds - Tight foreground bounds.
 * @param {number} pointCount - Number of points to sample.
 * @param {number} shapeIndex - Zero-based shape index used to seed the PRNG.
 * @returns {Float32Array} Interleaved world-space [x0, y0, x1, y1, ...] coordinates.
 */
function sampleWorldPoints(weights, width, height, bounds, pointCount, shapeIndex) {
  const pixelCount = width * height;
  const cdf = new Float64Array(pixelCount);
  let cumulative = 0;

  for (let i = 0; i < pixelCount; i++) {
    cumulative += weights[i];
    cdf[i] = cumulative;
  }

  const cx = (bounds.minX + bounds.maxX) / 2;
  const cy = (bounds.minY + bounds.maxY) / 2;
  const halfSpan = Math.max(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY) / 2;
  const scale = halfSpan > 0 ? TARGET_HALF_EXTENT / halfSpan : 1;

  const rng = mulberry32(SEED_BASE + shapeIndex);
  const coords = new Float32Array(pointCount * 2);

  for (let i = 0; i < pointCount; i++) {
    const target = rng() * cumulative;
    let lo = 0;
    let hi = pixelCount - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (cdf[mid] < target) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }

    const baseX = lo % width;
    const baseY = (lo - baseX) / width;
    const px = baseX + (rng() - 0.5);
    const py = baseY + (rng() - 0.5);

    coords[i * 2] = (px - cx) * scale;
    coords[i * 2 + 1] = -(py - cy) * scale;
  }

  // Deterministic Fisher-Yates shuffle so mobile prefix slices stay globally distributed
  for (let i = pointCount - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    if (j !== i) {
      const ix = i * 2;
      const jx = j * 2;
      const tmpX = coords[ix];
      const tmpY = coords[ix + 1];
      coords[ix] = coords[jx];
      coords[ix + 1] = coords[jx + 1];
      coords[jx] = tmpX;
      coords[jx + 1] = tmpY;
    }
  }

  return coords;
}

/**
 * Encode world-space (x, y) particle coordinates into the little-endian "TFSH" v1 binary format.
 *
 * @param {Float32Array} coords - Interleaved world-space [x0, y0, ...] coordinates.
 * @param {number} pointCount - Number of points in the buffer.
 * @returns {Buffer} Complete binary buffer ready to write to disk.
 */
function encodeShapeBinary(coords, pointCount) {
  const byteLength = HEADER_BYTES + pointCount * 4;
  const arrayBuffer = new ArrayBuffer(byteLength);
  const view = new DataView(arrayBuffer);

  // Magic "TFSH"
  view.setUint8(0, 0x54);
  view.setUint8(1, 0x46);
  view.setUint8(2, 0x53);
  view.setUint8(3, 0x48);
  view.setUint32(4, BINARY_VERSION, true);
  view.setUint32(8, pointCount, true);
  view.setFloat32(12, WORLD_MAX, true);

  for (let i = 0; i < pointCount; i++) {
    const wx = coords[i * 2];
    const wy = coords[i * 2 + 1];
    const qx = Math.round(clamp(wx / WORLD_MAX, -1, 1) * 32767);
    const qy = Math.round(clamp(wy / WORLD_MAX, -1, 1) * 32767);
    const offset = HEADER_BYTES + i * 4;
    view.setInt16(offset, qx, true);
    view.setInt16(offset + 2, qy, true);
  }

  return Buffer.from(arrayBuffer);
}

/**
 * Decode a "TFSH" v1 binary shape buffer back into dequantized world-space (x, y) coordinates.
 *
 * @param {Buffer} fileBuffer - Raw binary buffer read from disk.
 * @returns {{
 *   version: number,
 *   pointCount: number,
 *   worldMax: number,
 *   coords: Float32Array
 * }} Parsed header fields and dequantized coordinates.
 */
function decodeShapeBinary(fileBuffer) {
  if (fileBuffer.byteLength < HEADER_BYTES) {
    throw new Error(`Binary file too short: ${fileBuffer.byteLength} bytes`);
  }

  const view = new DataView(
    fileBuffer.buffer,
    fileBuffer.byteOffset,
    fileBuffer.byteLength,
  );

  const magic = String.fromCharCode(
    view.getUint8(0),
    view.getUint8(1),
    view.getUint8(2),
    view.getUint8(3),
  );
  if (magic !== "TFSH") {
    throw new Error(`Invalid magic header: ${magic}`);
  }

  const version = view.getUint32(4, true);
  const pointCount = view.getUint32(8, true);
  const worldMax = view.getFloat32(12, true);

  if (version !== BINARY_VERSION) {
    throw new Error(`Unsupported binary version: ${version}`);
  }
  if (pointCount === 0 || !Number.isFinite(worldMax) || worldMax <= 0) {
    throw new Error(`Invalid binary header metadata: count=${pointCount}, worldMax=${worldMax}`);
  }
  if (fileBuffer.byteLength < HEADER_BYTES + pointCount * 4) {
    throw new Error(`Truncated binary payload: expected ${HEADER_BYTES + pointCount * 4} bytes`);
  }

  const coords = new Float32Array(pointCount * 2);
  for (let i = 0; i < pointCount; i++) {
    const offset = HEADER_BYTES + i * 4;
    coords[i * 2] = (view.getInt16(offset, true) / 32767) * worldMax;
    coords[i * 2 + 1] = (view.getInt16(offset + 2, true) / 32767) * worldMax;
  }

  return { version, pointCount, worldMax, coords };
}

/**
 * Render a golden particle preview PNG from a generated `.bin` file on a `#04120E` canvas.
 *
 * @param {string} binPath - Path to the `.bin` file to read back and verify.
 * @param {string} previewPath - Output PNG path.
 * @param {number} size - Square preview canvas resolution in pixels.
 * @returns {Promise<{ minX: number, maxX: number, minY: number, maxY: number, pointCount: number }>} Decoded bounds and point count.
 */
async function renderPreviewPng(binPath, previewPath, size) {
  const fileBuffer = await fs.readFile(binPath);
  const { pointCount, coords } = decodeShapeBinary(fileBuffer);

  const accum = new Float32Array(size * size);
  const halfCanvas = size * 0.44;
  const invExtent = halfCanvas / TARGET_HALF_EXTENT;
  const cx = size / 2;
  const cy = size / 2;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (let i = 0; i < pointCount; i++) {
    const wx = coords[i * 2];
    const wy = coords[i * 2 + 1];
    if (wx < minX) minX = wx;
    if (wx > maxX) maxX = wx;
    if (wy < minY) minY = wy;
    if (wy > maxY) maxY = wy;

    const px = cx + wx * invExtent;
    const py = cy - wy * invExtent;
    const ix = Math.round(px);
    const iy = Math.round(py);

    if (ix >= 1 && ix < size - 1 && iy >= 1 && iy < size - 1) {
      const centerIdx = iy * size + ix;
      accum[centerIdx] += 0.9;
      accum[centerIdx - 1] += 0.28;
      accum[centerIdx + 1] += 0.28;
      accum[centerIdx - size] += 0.28;
      accum[centerIdx + size] += 0.28;
    }
  }

  const rgb = Buffer.alloc(size * size * 3);
  for (let i = 0; i < size * size; i++) {
    const density = accum[i];
    const offset = i * 3;
    if (density <= 0) {
      rgb[offset] = PREVIEW_BG[0];
      rgb[offset + 1] = PREVIEW_BG[1];
      rgb[offset + 2] = PREVIEW_BG[2];
    } else {
      const alpha = 1 - Math.exp(-density * 0.72);
      const highlightMix = clamp((density - 0.8) / 2.2, 0, 1);
      const goldR =
        PREVIEW_GOLD_PRIMARY[0] +
        (PREVIEW_GOLD_HIGHLIGHT[0] - PREVIEW_GOLD_PRIMARY[0]) * highlightMix;
      const goldG =
        PREVIEW_GOLD_PRIMARY[1] +
        (PREVIEW_GOLD_HIGHLIGHT[1] - PREVIEW_GOLD_PRIMARY[1]) * highlightMix;
      const goldB =
        PREVIEW_GOLD_PRIMARY[2] +
        (PREVIEW_GOLD_HIGHLIGHT[2] - PREVIEW_GOLD_PRIMARY[2]) * highlightMix;

      rgb[offset] = Math.round(PREVIEW_BG[0] + (goldR - PREVIEW_BG[0]) * alpha);
      rgb[offset + 1] = Math.round(PREVIEW_BG[1] + (goldG - PREVIEW_BG[1]) * alpha);
      rgb[offset + 2] = Math.round(PREVIEW_BG[2] + (goldB - PREVIEW_BG[2]) * alpha);
    }
  }

  await sharp(rgb, {
    raw: { width: size, height: size, channels: 3 },
  })
    .png()
    .toFile(previewPath);

  return { minX, maxX, minY, maxY, pointCount };
}

/**
 * Convert `1.svg`..`5.svg` into `shape-0.bin`..`shape-4.bin` and optionally render preview PNGs.
 *
 * @returns {Promise<void>} Resolves when all five shapes are converted and verified.
 */
async function main() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(scriptDir, "..");
  const defaultOutDir = path.join(repoRoot, "public", "shapes");
  const { inputDir, outDir, previewDir, count, size } = parseCliArgs(
    process.argv.slice(2),
    defaultOutDir,
  );

  await fs.mkdir(outDir, { recursive: true });
  if (previewDir) {
    await fs.mkdir(previewDir, { recursive: true });
  }

  for (let shapeIndex = 0; shapeIndex < SHAPE_COUNT; shapeIndex++) {
    const svgFile = `${shapeIndex + 1}.svg`;
    const svgPath = path.join(inputDir, svgFile);
    const binFile = `shape-${shapeIndex}.bin`;
    const binPath = path.join(outDir, binFile);

    const raster = await rasterizeSvg(svgPath, size);
    const { weights, minX, maxX, minY, maxY, totalWeight } = computeSamplingWeights(
      raster.data,
      raster.width,
      raster.height,
      raster.channels,
    );
    const coords = sampleWorldPoints(
      weights,
      raster.width,
      raster.height,
      { minX, maxX, minY, maxY },
      count,
      shapeIndex,
    );
    const binBuffer = encodeShapeBinary(coords, count);
    await fs.writeFile(binPath, binBuffer);

    let previewSummary = "";
    if (previewDir) {
      const previewPath = path.join(previewDir, `preview-${shapeIndex}.png`);
      const stats = await renderPreviewPng(binPath, previewPath, size);
      previewSummary = ` | preview=${previewPath} bounds=[${stats.minX.toFixed(3)}..${stats.maxX.toFixed(3)}, ${stats.minY.toFixed(3)}..${stats.maxY.toFixed(3)}]`;
    }

    console.log(
      `${svgFile} -> ${binFile}: ${binBuffer.byteLength} bytes, ${count} pts, weight=${totalWeight.toFixed(1)}, pixelBounds=[${minX}..${maxX}, ${minY}..${maxY}]${previewSummary}`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
