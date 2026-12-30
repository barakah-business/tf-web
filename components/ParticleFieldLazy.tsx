"use client";

import dynamic from "next/dynamic";

/**
 * Loads the particle engine (and three.js) lazily in the browser only,
 * after the main content — it is excluded from server rendering.
 */
const ParticleFieldLazy = dynamic(() => import("./ParticleField"), {
  ssr: false,
  loading: () => null,
});

export default ParticleFieldLazy;
