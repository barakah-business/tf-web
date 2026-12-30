"use client";

import { useEffect, useRef, type PointerEvent } from "react";

const ARCH = "M410 250V150C410 80 520 62 600 12C680 62 790 80 790 150V250";

const css = `
.tfw { display: block; width: 100%; height: auto; margin: 2rem 0 4.5rem; user-select: none; }
.tfw-line { stroke-dasharray: 1; transition: stroke-dashoffset 1.6s ease; }
.tfw-dawn { transition: transform 1.8s cubic-bezier(.45,0,.2,1) .5s; }
.tfw-lamp { transform: translate(-400px, 380px); transition: transform .2s ease-out; }
.tfw-wait .tfw-line { stroke-dashoffset: 1; }
.tfw-wait .tfw-dawn { transform: translateY(520px); }
.tfw:not(.tfw-wait) .tfw-lamp { animation: tfw-sweep 2.8s ease-in-out 1.6s; }
@keyframes tfw-sweep {
  from { transform: translate(-200px, 380px); }
  to { transform: translate(1400px, 380px); }
}
@media (prefers-reduced-motion: reduce) {
  .tfw * { transition: none !important; animation: none !important; }
}
`;

function Names({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <text x="600" y="200" textAnchor="middle" direction="rtl" lang="ar" style={{ fontFamily: "var(--font-arabic)", fontSize: 130 }}>
        تقوى
      </text>
      <text x="50" y="455" textLength="1100" lengthAdjust="spacing" style={{ fontFamily: "var(--font-display)", fontSize: 230, fontWeight: 400 }}>
        TAQWAA
      </text>
    </g>
  );
}

export default function FooterWordmark() {
  const svg = useRef<SVGSVGElement>(null);
  const lamp = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) el.classList.remove("tfw-wait");
        else if (!entry.isIntersecting) el.classList.add("tfw-wait");
      },
      { threshold: [0, 0.3] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 1200;
    const y = ((e.clientY - box.top) / box.height) * 520;
    if (lamp.current) {
      lamp.current.style.animation = "none";
      lamp.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  const leave = () => {
    if (lamp.current) lamp.current.style.transform = "";
  };

  return (
    <svg ref={svg} viewBox="0 0 1200 520" className="tfw" aria-hidden="true" onPointerMove={move} onPointerLeave={leave}>
      <style>{css}</style>
      <defs>
        <linearGradient id="tfw-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2DCA6" stopOpacity=".85" />
          <stop offset="1" stopColor="#D9B36C" stopOpacity=".2" />
        </linearGradient>
        <pattern id="tfw-lattice" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#2FA67A" />
          <g fill="none" stroke="#FFF0C2" strokeWidth="2">
            <circle cx="0" cy="0" r="18" />
            <circle cx="36" cy="0" r="18" />
            <circle cx="18" cy="18" r="18" />
            <circle cx="0" cy="36" r="18" />
            <circle cx="36" cy="36" r="18" />
          </g>
        </pattern>
        <radialGradient id="tfw-glow">
          <stop offset=".35" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <clipPath id="tfw-rise">
          <rect className="tfw-dawn" width="1200" height="520" />
        </clipPath>
        <mask id="tfw-light" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="520">
          <circle ref={lamp} className="tfw-lamp" r="220" fill="url(#tfw-glow)" />
        </mask>
      </defs>

      <g fill="none" stroke="#D9B36C" strokeOpacity=".55" strokeWidth="1.5">
        <path className="tfw-line" pathLength="1" d={ARCH} />
        <path className="tfw-line" pathLength="1" d="M600 250H30" />
        <path className="tfw-line" pathLength="1" d="M600 250H1170" />
      </g>

      <Names fill="rgba(217,179,108,.1)" />
      <g clipPath="url(#tfw-rise)">
        <Names fill="url(#tfw-gold)" />
      </g>
      <g mask="url(#tfw-light)">
        <Names fill="url(#tfw-lattice)" />
      </g>
    </svg>
  );
}
