"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import {
  generateShape,
  loadShapeData,
  readParticleTheme,
  type ParticleTheme,
  type RgbTriplet,
  type ShapeIndex,
} from "@/lib/shapes";

const ROUTE_SHAPE: Record<string, ShapeIndex> = {
  "/": 0,
  "/about": 1,
  "/how-it-works": 0,
  "/scholar-council": 2,
  "/membership": 0,
  "/faq": 1,
  "/partners": 3,
  "/investors": 0,
  "/contact": 4,
};

const ROUTE_SIDE: Record<string, "center" | "left" | "right"> = {
  "/": "center",
  "/about": "left",
  "/how-it-works": "left",
  "/scholar-council": "left",
  "/membership": "left",
  "/faq": "left",
  "/partners": "left",
  "/investors": "left",
  "/contact": "center",
};

/**
 * Converts a `0..255` sRGB triplet into a Three.js `Vector3` (`0..1`) without linear-space
 * conversion, matching `ShaderMaterial`'s direct sRGB `gl_FragColor` output.
 *
 * @param rgb - Source RGB triplet (`0..255`).
 * @returns Normalized sRGB `Vector3`.
 */
function rgbToSrgbVec3(rgb: RgbTriplet): THREE.Vector3 {
  return new THREE.Vector3(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
}

/**
 * Compares two RGB triplets for exact channel equality.
 *
 * @param a - First RGB triplet.
 * @param b - Second RGB triplet.
 * @returns `true` if all three channels match.
 */
function rgbEqual(a: RgbTriplet, b: RgbTriplet): boolean {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}

const VERT = /* glsl */ `
attribute vec3 aP0;
attribute vec3 aP1;
attribute vec3 aP2;
attribute vec3 aP3;
attribute vec3 aP4;
attribute float aRand;
attribute float aPhase;
attribute float aBright;

uniform float uMorph;
uniform float uTime;
uniform float uPixelRatio;
uniform vec3 uMouse;
uniform float uBold;
uniform vec3 uColorPrimary;
uniform vec3 uColorHighlight;
uniform vec3 uColorAccent;
uniform float uLoadFade;

varying float vAlpha;
varying vec3 vColor;
varying float vBright;

vec3 shapePos(float idx) {
  // Modulo 5 so morph values wrap cleanly across the five shapes.
  float m = mod(idx, 5.0);
  if (m < 0.5) return aP0;
  if (m < 1.5) return aP1;
  if (m < 2.5) return aP2;
  if (m < 3.5) return aP3;
  return aP4;
}

void main() {
  float i0 = max(floor(uMorph), 0.0);
  float frac = clamp(uMorph - i0, 0.0, 1.0);
  // Each particle has its own delay, spread across 55% of the morph
  float t = clamp((frac - aRand * 0.55) / 0.45, 0.0, 1.0);
  float eased = t * t * (3.0 - 2.0 * t);

  vec3 pos = mix(shapePos(i0), shapePos(i0 + 1.0), eased);

  // Arc outward mid-flight
  vec3 radial = normalize(pos + vec3(0.0001));
  pos += radial * sin(3.14159 * t) * 0.55;

  // Keep X/Y nearly locked so fine text & logo strokes stay razor sharp; breathe gently in Z
  pos.x += sin(uTime * 0.6 + aPhase * 6.2831 + pos.y * 1.8) * 0.003;
  pos.y += cos(uTime * 0.5 + aPhase * 4.7 + pos.x * 1.6) * 0.003;
  pos.z += sin(uTime * 0.45 + aPhase * 9.4) * 0.012;

  // No lateral scatter beside side-aligned content so interior typography stays legible
  pos.xy += vec2(0.0);

  // Cursor parts the cloud
  vec3 toP = pos - uMouse;
  float dist = length(toP);
  float influence = smoothstep(1.5, 0.0, dist);
  pos += normalize(toP + vec3(0.0001)) * influence * 0.38;

  // Twinkle
  float twinkle = 0.78 + 0.22 * sin(uTime * (0.8 + aRand * 1.6) + aPhase * 40.0);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // Shallow depth of field: particles far from the focal plane fade and soften
  float focal = abs(-mv.z - 9.0);
  float dof = exp(-focal * 0.22);

  // Fine, crisp dust points so tiny interior typography & logos stay sharp
  float size = (0.24 + aBright * 0.8) * twinkle;
  gl_PointSize = clamp(size * (1.0 + 0.08 * uBold) * uPixelRatio * (18.0 / -mv.z), 1.0, 3.6 * uPixelRatio);
  gl_Position = projectionMatrix * mv;

  // Gentle dimming near the centre of the screen so the hero shape stays visible yet behind text.
  vec2 ndc = gl_Position.xy / max(gl_Position.w, 0.0001);
  float centerDim = smoothstep(1.05, 0.15, length(vec2(ndc.x * 0.75, ndc.y)));

  vec3 col = aRand < 0.06 ? uColorAccent : uColorPrimary;
  col = mix(col, uColorHighlight, clamp(aBright, 0.0, 1.0) * 0.85);

  vColor = col * (0.82 + 0.45 * dof) * (1.0 + influence * 0.9);
  vAlpha = uLoadFade * (0.24 + 0.42 * dof) * twinkle * (0.65 + aBright * 0.8) * (1.0 + influence * 1.1) * mix(1.0, 0.78, centerDim * (1.0 - uBold)) * (1.0 + 0.5 * uBold);
  vBright = aBright + influence;
}
`;

const FRAG = /* glsl */ `
precision mediump float;
varying float vAlpha;
varying vec3 vColor;
varying float vBright;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  float disc = smoothstep(0.5, 0.08, d);
  float alpha = disc * vAlpha * 0.82;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

export default function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const initialShape = ROUTE_SHAPE[pathname ?? "/"] ?? 0;
  const stateRef = useRef<{
    morph: number;
    target: number;
    routeShape: ShapeIndex;
    routeSide: "center" | "left" | "right";
  }>({
    morph: initialShape,
    target: initialShape,
    routeShape: initialShape,
    routeSide: ROUTE_SIDE[pathname ?? "/"] ?? "left",
  });
  const shapeKey = pathname ?? "/";

  // Route change: update the authoritative target shape & side so the particle cloud
  // smoothly morphs and glides to the new page's hero (hidden cached routes are filtered out).
  useEffect(() => {
    const nextShape = ROUTE_SHAPE[shapeKey] ?? 0;
    const nextSide = ROUTE_SIDE[shapeKey] ?? "left";
    stateRef.current.routeShape = nextShape;
    stateRef.current.routeSide = nextSide;
    stateRef.current.target = nextShape;
  }, [shapeKey]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      // No WebGL: content remains fully readable over the CSS glow.
      mount.style.display = "none";
      return;
    }
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
    const COUNT = () => (window.matchMedia("(min-width: 768px)").matches ? 90000 : 34000);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const count = COUNT();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    ([0, 1, 2, 3, 4] as ShapeIndex[]).forEach((s) => {
      geo.setAttribute(`aP${s}`, new THREE.BufferAttribute(generateShape(s, count), 3));
    });
    const rands = new Float32Array(count);
    const phases = new Float32Array(count);
    const brights = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      rands[i] = Math.random();
      phases[i] = Math.random();
      // A few bright motes among fine dust
      brights[i] = Math.random() < 0.045 ? 0.7 + Math.random() * 0.3 : Math.random() * 0.12;
    }
    geo.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aBright", new THREE.BufferAttribute(brights, 1));

    let activeTheme: ParticleTheme = readParticleTheme();

    const uniforms = {
      uMorph: { value: stateRef.current.morph },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
      uBold: { value: 0 },
      uColorPrimary: { value: rgbToSrgbVec3(activeTheme.primary) },
      uColorHighlight: { value: rgbToSrgbVec3(activeTheme.highlight) },
      uColorAccent: { value: rgbToSrgbVec3(activeTheme.accent) },
      uLoadFade: { value: 0.0 },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const resize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      renderer.setSize(w, h, true);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.75);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Shape position (beside / above text) is resolved per-frame from the
      // active section's data-text-side, so it glides when the side changes.
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    const onMouseOut = () => {
      uniforms.uMouse.value.set(999, 999, 0);
    };
    window.addEventListener("mouseout", onMouseOut);

    // Where the shape sits, from the active section's data-text-side:
    // desktop — opposite the text (or centred above it); phones — above the text.
    const desiredForSide = (side: string | undefined) => {
      if (!isDesktop()) return { x: 0, y: 1.35, s: 0.72 };
      const x = 4.69 * camera.aspect * 0.5; // centred cleanly in the empty half
      const sc = Math.min(1.05, x / 3.0);
      if (side === "right") return { x: -x, y: 0, s: sc };
      if (side === "left") return { x, y: 0, s: sc };
      return { x: 0, y: 0.1, s: 0.92 };
    };
    let desiredPos = desiredForSide(undefined);

    // Helper: exclude hidden/cached route sections (e.g. Next.js <Activity> display:none trees)
    const visibleShapeSections = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-shape]")).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });

    // Morph target from scroll: only starts once the next section actually enters view
    // (top < 95% viewport height) so hero shapes stay 100% intact at scrollY = 0.
    const computeMorphState = (): { value: number; side: string | undefined } => {
      const sections = visibleShapeSections();
      if (sections.length === 0) return { value: stateRef.current.routeShape, side: stateRef.current.routeSide };
      const vh = window.innerHeight;
      let value = Number(sections[0].dataset?.shape || 0);
      let active: HTMLElement = sections[0];
      for (let i = 1; i < sections.length; i++) {
        const top = sections[i].getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.75)));
        if (p <= 0) break; // later sections not in view yet — stay cleanly on current shape
        const prev = Number(sections[i - 1].dataset?.shape || 0);
        const cur = Number(sections[i].dataset?.shape || 0);
        value = prev + (cur - prev) * p;
        active = sections[i];
        if (p < 1) break; // mid-morph to this section
      }
      return { value, side: active.dataset?.textSide };
    };
    stateRef.current.target = computeMorphState().value;
    const activeInitialShape = (((Math.round(stateRef.current.target) % 5) + 5) % 5) as ShapeIndex;

    let lastGlowIdx = -1;
    let loadFadeTarget = 0;
    let lastThemeSyncAt = performance.now();
    const timer = new THREE.Timer();

    /**
     * Re-reads CSS particle color and glow variables, updating shader uniforms and
     * invalidating `lastGlowIdx` if any glow tint changed.
     *
     * @returns `true` if either particle colors or glow tints changed.
     */
    const syncThemeFromCss = (): boolean => {
      const nextTheme = readParticleTheme();
      const colorsChanged =
        !rgbEqual(nextTheme.primary, activeTheme.primary) ||
        !rgbEqual(nextTheme.highlight, activeTheme.highlight) ||
        !rgbEqual(nextTheme.accent, activeTheme.accent);
      const glowsChanged = nextTheme.glows.some((g, i) => !rgbEqual(g, activeTheme.glows[i]));

      if (!colorsChanged && !glowsChanged) {
        return false;
      }

      if (colorsChanged) {
        uniforms.uColorPrimary.value.set(
          nextTheme.primary[0] / 255,
          nextTheme.primary[1] / 255,
          nextTheme.primary[2] / 255,
        );
        uniforms.uColorHighlight.value.set(
          nextTheme.highlight[0] / 255,
          nextTheme.highlight[1] / 255,
          nextTheme.highlight[2] / 255,
        );
        uniforms.uColorAccent.value.set(
          nextTheme.accent[0] / 255,
          nextTheme.accent[1] / 255,
          nextTheme.accent[2] / 255,
        );
      }

      if (glowsChanged) {
        lastGlowIdx = -1;
      }

      activeTheme = nextTheme;
      return true;
    };

    // Pause-animation control (components/PauseAnimation.tsx)
    let paused = false;
    let pauseStartedAt = 0;
    let pausedTotal = 0;
    const onPauseChange = (e: Event) => {
      const next = (e as CustomEvent<{ paused?: boolean }>).detail?.paused;
      if (typeof next !== "boolean" || next === paused) return;
      if (next) {
        pauseStartedAt = timer.getElapsed();
      } else {
        pausedTotal += timer.getElapsed() - pauseStartedAt;
      }
      paused = next;
    };
    window.addEventListener("tf:animation-pause", onPauseChange as EventListener);
    let raf = 0;
    let alive = true;

    camera.position.z = 9;

    const renderFrame = (timestamp?: number) => {
      timer.update(timestamp);
      const dt = paused ? 0 : Math.min(timer.getDelta(), 0.05);
      const elapsed = paused ? pauseStartedAt - pausedTotal : timer.getElapsed() - pausedTotal;

      const now = performance.now();
      const morphState = computeMorphState();
      stateRef.current.target = morphState.value;
      desiredPos = desiredForSide(morphState.side);
      // Smoothly glide position and morph shape across both scroll and route transitions
      const kp = reduced ? 1 : 1 - Math.exp(-dt * 2.5);
      group.position.x += (desiredPos.x - group.position.x) * kp;
      group.position.y += (desiredPos.y - group.position.y) * kp;
      const nextScale = group.scale.x + (desiredPos.s - group.scale.x) * kp;
      group.scale.setScalar(nextScale);
      // Bold only while side-aligned content is in the middle of the screen
      const mid = window.innerHeight * 0.5;
      const boldHere = visibleShapeSections().some((el) => {
        const r = el.getBoundingClientRect();
        return el.dataset.textSide !== "center" && r.top < mid && r.bottom > mid;
      });
      const boldTarget = boldHere ? (isDesktop() ? 1 : 0.3) : 0;
      uniforms.uBold.value += (boldTarget - uniforms.uBold.value) * kp;
      // Smooth the scroll/route value so the morph glides (frame-rate independent lerp)
      const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
      stateRef.current.morph += (stateRef.current.target - stateRef.current.morph) * k;
      uniforms.uMorph.value = stateRef.current.morph;
      uniforms.uTime.value = reduced ? 0 : elapsed;

      const kFade = reduced ? 1 : 1 - Math.exp(-dt * 8.0);
      uniforms.uLoadFade.value += (loadFadeTarget - uniforms.uLoadFade.value) * kFade;

      if (now - lastThemeSyncAt >= 500) {
        lastThemeSyncAt = now;
        syncThemeFromCss();
      }

      // Glow tint follows the current shape
      const rawIdx = Math.round(stateRef.current.morph);
      const idx = ((rawIdx % 5) + 5) % 5;
      if (idx !== lastGlowIdx) {
        lastGlowIdx = idx;
        const [r, g, b] = activeTheme.glows[idx];
        document.documentElement.style.setProperty("--glow", `${r}, ${g}, ${b}`);
      }

      // Camera drifts with the mouse
      if (!reduced && !paused) {
        mouse.x += (mouse.tx - mouse.x) * 0.045;
        mouse.y += (mouse.ty - mouse.y) * 0.045;
      }
      camera.position.x = mouse.x * 0.55;
      camera.position.y = mouse.y * 0.35;
      // The camera stays centred so the shape remains on its own side
      camera.lookAt(0, isDesktop() ? 0 : -0.2, 0);

      // Mouse world position on the shape plane (for cursor parting)
      const vec = new THREE.Vector3(mouse.tx, mouse.ty, 0.5).unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      const distToPlane = (0 - camera.position.z) / dir.z;
      const hit = camera.position.clone().add(dir.multiplyScalar(distToPlane));
      // Convert into group-local coordinates
      uniforms.uMouse.value.set((hit.x - group.position.x) / group.scale.x, (hit.y - group.position.y) / group.scale.y, hit.z);

      renderer.render(scene, camera);
    };

    /**
     * Handles DOM/style mutations that may alter `--particle-*` CSS custom properties,
     * debounced so Next.js route-transition `<head>` updates don't trigger repeated
     * `getComputedStyle` layout thrashing.
     */
    let themeDebounce = 0;
    const onThemeMutation = () => {
      if (!alive) return;
      if (themeDebounce) return;
      themeDebounce = window.setTimeout(() => {
        themeDebounce = 0;
        if (!alive) return;
        const changed = syncThemeFromCss();
        if (reduced && changed) {
          renderFrame();
        }
      }, 150);
    };

    const rootObserver = new MutationObserver(onThemeMutation);
    rootObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    const headObserver = new MutationObserver(onThemeMutation);
    headObserver.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });

    const controller = new AbortController();

    /**
     * Fetches a binary shape asset and updates the corresponding geometry buffer attribute
     * in place, revealing the particle cloud once the initially visible shape finishes.
     *
     * @param s - Shape index (`0` through `4`) to fetch.
     */
    const loadSingleShape = async (s: ShapeIndex): Promise<void> => {
      try {
        const data = await loadShapeData(s, count, controller.signal);
        if (!alive || controller.signal.aborted) return;
        const attr = geo.getAttribute(`aP${s}`) as THREE.BufferAttribute | undefined;
        if (attr) {
          (attr.array as Float32Array).set(data);
          attr.needsUpdate = true;
        }
        if (s === activeInitialShape) {
          loadFadeTarget = 1;
        }
        if (reduced) {
          renderFrame();
        }
      } catch (err) {
        if (controller.signal.aborted || (err instanceof DOMException && err.name === "AbortError")) {
          return;
        }
        console.warn(`Failed to load shape ${s}, keeping fallback buffer:`, err);
        if (s === activeInitialShape && alive) {
          loadFadeTarget = 1;
          if (reduced) {
            renderFrame();
          }
        }
      }
    };

    /**
     * Prioritizes loading `activeInitialShape` first, then loads the remaining shapes in parallel.
     */
    const loadAllShapes = async (): Promise<void> => {
      await loadSingleShape(activeInitialShape);
      if (!alive || controller.signal.aborted) return;
      const remaining = ([0, 1, 2, 3, 4] as ShapeIndex[]).filter((s) => s !== activeInitialShape);
      await Promise.allSettled(remaining.map((s) => loadSingleShape(s)));
    };
    void loadAllShapes();

    if (reduced) {
      // Static single frame, no motion
      renderFrame();
    } else {
      const loop = (timestamp: number) => {
        if (!alive) return;
        renderFrame(timestamp);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      alive = false;
      controller.abort();
      rootObserver.disconnect();
      headObserver.disconnect();
      if (themeDebounce) clearTimeout(themeDebounce);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("tf:animation-pause", onPauseChange as EventListener);
      timer.dispose();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
    // Single canvas for the whole app lifetime; shape state handled via refs/DOM sections.
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" style={{ contain: "strict" }} />;
}
