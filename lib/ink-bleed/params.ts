import type { Theme } from "./types";

export interface InkParams {
  /**
   * Seconds for the ink spread (increase to make slower, decrease to make faster).
   * Example: 1.4 = snappy, 2.0 = smooth & deliberate, 2.8 = dramatic slow bleed.
   */
  duration: number;
  /** Seconds for the overlay canvas to fade out after the spread finishes. */
  fadeOut: number;
  /**
   * Global playback speed multiplier applied to both the ink spread and toggle icon morph.
   * Example: 0.5 = 2x slower, 1 = normal speed, 1.5 = 1.5x faster.
   */
  timeScale: number;
  /** Seconds for the CSS fallback cross-fade (used if WebGL2/snapshots aren't active). */
  cssFadeDuration: number;
  /** Tendril reach multiplier, 0 = clean blob. */
  tendril: number;
  /** Noise frequency multiplier: lower = bigger, lazier shapes. */
  noiseScale: number;
  /** Frontier half-width in CSS px. */
  softness: number;
  /** Speed at which the shape evolves during the spread. */
  drift: number;
}

export const inkParams: InkParams = {
  duration: 2.3,
  fadeOut: 0.25,
  timeScale: 1,
  cssFadeDuration: 0.75,
  tendril: 5,
  noiseScale: 5,
  softness: 2.8,
  drift: 5,
};

/** Pigment colour pooled at the frontier, keyed by the theme being revealed. */
export const RIM_COLOR: Record<Theme, [number, number, number]> = {
  dark: [0.14, 0.145, 0.155], // charcoal grey pigment pooling at frontier
  light: [0.97, 0.95, 0.9], // warm cream pigment pooling at frontier
};
