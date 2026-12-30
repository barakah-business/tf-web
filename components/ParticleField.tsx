"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import { generateShape, SHAPE_GLOW, type ShapeIndex } from "@/lib/shapes";

const ROUTE_SHAPE: Record<string, ShapeIndex> = {
  "/": 0,
  "/about": 1,
  "/how-it-works": 2,
  "/scholar-council": 2,
  "/membership": 4,
  "/faq": 0,
  "/partners": 1,
  "/investors": 2,
  "/contact": 3,
};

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

varying float vAlpha;
varying vec3 vColor;
varying float vBright;

vec3 shapePos(float idx) {
  // Modulo 5 so morph values can keep rising past the lantern and wrap
  // back to the crescent (pages with more steps than shapes repeat the cycle).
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

  // Gentle wobble
  pos.x += sin(uTime * 0.6 + aPhase * 6.2831 + pos.y * 1.8) * 0.035;
  pos.y += cos(uTime * 0.5 + aPhase * 4.7 + pos.x * 1.6) * 0.03;
  pos.z += sin(uTime * 0.45 + aPhase * 9.4) * 0.03;

  // Thicker strokes beside side-aligned content
  pos.xy += vec2(sin(aPhase * 91.7), cos(aRand * 73.3)) * 0.05 * uBold;

  // Cursor parts the cloud
  vec3 toP = pos - uMouse;
  float dist = length(toP);
  float influence = smoothstep(1.5, 0.0, dist);
  pos += normalize(toP + vec3(0.0001)) * influence * 0.38;

  // Twinkle
  float twinkle = 0.72 + 0.28 * sin(uTime * (0.8 + aRand * 1.6) + aPhase * 40.0);

  // Lantern flicker when the lantern shape is active (modulo for wrap-around cycles)
  float lanternAmt = smoothstep(3.6, 4.0, mod(uMorph, 5.0));
  float flicker = 1.0 + lanternAmt * 0.22 * sin(uTime * 11.0 + aPhase * 60.0) * sin(uTime * 5.3 + aPhase * 20.0);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // Shallow depth of field: particles far from the focal plane fade and soften
  float focal = abs(-mv.z - 9.0);
  float dof = exp(-focal * 0.22);

  float size = (0.4 + aBright * 1.7) * twinkle * flicker;
  gl_PointSize = clamp(size * (1.0 + 0.6 * uBold) * uPixelRatio * (20.0 / -mv.z), 1.0, 9.0 * uPixelRatio);
  gl_Position = projectionMatrix * mv;

  // Dim particles near the centre of the screen so they stay behind text.
  vec2 ndc = gl_Position.xy / max(gl_Position.w, 0.0001);
  float centerDim = smoothstep(1.05, 0.15, length(vec2(ndc.x * 0.75, ndc.y)));

  // Mostly warm gold dust, a minority emerald, bright motes in light gold
  vec3 gold = vec3(0.85, 0.70, 0.42);
  vec3 lightGold = vec3(0.95, 0.86, 0.65);
  vec3 emerald = vec3(0.18, 0.65, 0.48);
  vec3 col = aRand < 0.06 ? emerald : gold;
  col = mix(col, lightGold, clamp(aBright, 0.0, 1.0) * 0.8);

  vColor = col * (0.5 + 0.4 * dof) * flicker * (1.0 + influence * 0.9);
  vAlpha = (0.08 + 0.3 * dof) * twinkle * (0.5 + aBright * 0.8) * (1.0 + influence * 1.2) * mix(1.0, 0.45, centerDim * (1.0 - uBold)) * (1.0 + 1.2 * uBold);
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
  float disc = smoothstep(0.5, 0.05, d);
  float alpha = disc * vAlpha * 0.6;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

export default function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const initialShape = ROUTE_SHAPE[pathname ?? "/"] ?? 0;
  const stateRef = useRef<{ morph: number; target: number }>({ morph: initialShape, target: initialShape });
  const shapeKey = pathname ?? "/";

  // Route change: start the new page's shape from the previous one (morphs across pages)
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-shape]");
    const first = el ? Number(el.dataset.shape || initialShape) : initialShape;
    stateRef.current.target = first;
  }, [shapeKey, initialShape]);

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

    const uniforms = {
      uMorph: { value: stateRef.current.morph },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
      uBold: { value: 0 },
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
    window.addEventListener("mouseout", () => {
      uniforms.uMouse.value.set(999, 999, 0);
    });

    // Where the shape sits, from the active section's data-text-side:
    // desktop — opposite the text (or centred above it); phones — above the text.
    const desiredForSide = (side: string | undefined) => {
      if (!isDesktop()) return { x: 0, y: 1.35, s: 0.72 };
      const x = 4.69 * camera.aspect * 0.48; // middle of the empty half
      const sc = Math.min(1.15, x / 2.8);
      if (side === "right") return { x: -x, y: 0, s: sc };
      if (side === "left") return { x, y: 0, s: sc };
      return { x: 0, y: 0.1, s: 0.92 };
    };
    let desiredPos = desiredForSide(undefined);

    // Morph target from scroll: starts when next section top hits 130% viewport, ends at 20%
    const computeMorphState = (): { value: number; side: string | undefined } => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));
      if (sections.length === 0) return { value: stateRef.current.target, side: undefined };
      const vh = window.innerHeight;
      let value = Number(sections[0].dataset?.shape || 0);
      let active: HTMLElement = sections[0];
      for (let i = 1; i < sections.length; i++) {
        const top = sections[i].getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (vh * 1.3 - top) / (vh * 1.1)));
        if (p <= 0) break; // later sections not reached yet — stay on current shape
        const prev = Number(sections[i - 1].dataset?.shape || 0);
        const cur = Number(sections[i].dataset?.shape || 0);
        value = prev + (cur - prev) * p;
        active = sections[i];
        if (p < 1) break; // mid-morph to this section
      }
      return { value, side: active.dataset?.textSide };
    };
    stateRef.current.target = computeMorphState().value;

    let lastGlowIdx = -1;
    const timer = new THREE.Timer();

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

      const morphState = computeMorphState();
      stateRef.current.target = morphState.value;
      desiredPos = desiredForSide(morphState.side);
      // Glide the shape to beside/above the active section's text
      const kp = reduced ? 1 : 1 - Math.exp(-dt * 2.5);
      group.position.x += (desiredPos.x - group.position.x) * kp;
      group.position.y += (desiredPos.y - group.position.y) * kp;
      const nextScale = group.scale.x + (desiredPos.s - group.scale.x) * kp;
      group.scale.setScalar(nextScale);
      // Bold only while side-aligned content is in the middle of the screen
      const mid = window.innerHeight * 0.5;
      const boldHere = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]")).some((el) => {
        const r = el.getBoundingClientRect();
        return el.dataset.textSide !== "center" && r.top < mid && r.bottom > mid;
      });
      const boldTarget = boldHere ? (isDesktop() ? 1 : 0.3) : 0;
      uniforms.uBold.value += (boldTarget - uniforms.uBold.value) * kp;
      // Smooth the scroll value so the morph glides (frame-rate independent lerp)
      const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
      stateRef.current.morph += (stateRef.current.target - stateRef.current.morph) * k;
      uniforms.uMorph.value = stateRef.current.morph;
      uniforms.uTime.value = reduced ? 0 : elapsed;

      // Glow tint follows the current shape
      const rawIdx = Math.round(stateRef.current.morph);
      const idx = ((rawIdx % 5) + 5) % 5;
      if (idx !== lastGlowIdx) {
        lastGlowIdx = idx;
        const [r, g, b] = SHAPE_GLOW[idx];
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
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("tf:animation-pause", onPauseChange as EventListener);
      timer.dispose();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
    // Single canvas for the whole app lifetime; shape state handled via refs/DOM sections.
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" style={{ contain: "strict" }} />;
}
