// Cheap, synchronous heuristics — no benchmarking, so it never costs a frame.
// Used to pick DPR, particle counts, and shadow quality once at mount.

export function getDeviceTier() {
  if (typeof window === "undefined") return "high";

  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4; // Chrome-only, undefined elsewhere
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isSmallViewport = window.innerWidth < 820;
  const saveData = navigator.connection?.saveData;

  if (saveData) return "low";
  if (isCoarsePointer && isSmallViewport && cores <= 4) return "low";
  if (isCoarsePointer || isSmallViewport || mem <= 4) return "mid";
  return "high";
}

export const TIER_SETTINGS = {
  low: {
    dpr: [1, 1],
    particleCount: 90,
    shadows: false,
    transmissionSamples: 4,
    bloom: false,
  },
  mid: {
    dpr: [1, 1.5],
    particleCount: 220,
    shadows: false,
    transmissionSamples: 6,
    bloom: true,
  },
  high: {
    dpr: [1, 2],
    particleCount: 420,
    shadows: true,
    transmissionSamples: 10,
    bloom: true,
  },
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
