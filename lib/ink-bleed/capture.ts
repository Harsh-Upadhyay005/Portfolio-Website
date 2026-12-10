import type { Theme } from "./types";

/**
 * Full-document snapshots of the page in a given theme.
 *
 * Uses html2canvas-pro so modern Tailwind CSS v4 color spaces (oklch/oklab/color-mix)
 * render cleanly. The target theme class is applied inside html2canvas's cloned DOM
 * via `onclone` so the live page never flickers during background pre-capture.
 */

export interface Snapshot {
  theme: Theme;
  canvas: HTMLCanvasElement;
  /** Texture pixels per CSS pixel. */
  scale: number;
  /** Layout this snapshot is valid for; see {@link layoutKey}. */
  key: string;
  ms: number;
}

const BACKGROUND: Record<Theme, string> = {
  light: "#f9fafb",
  dark: "#18181b",
};

const isCoarsePointer = (): boolean => window.matchMedia("(pointer: coarse)").matches;

/** Device-pixel ratio used for both the snapshots and the overlay canvas. */
export function renderScale(): number {
  const cap = isCoarsePointer() ? 1.5 : 2;
  return Math.min(window.devicePixelRatio || 1, cap);
}

export function documentSize(): { width: number; height: number } {
  const el = document.documentElement;
  return { width: el.clientWidth, height: Math.max(el.scrollHeight, el.clientHeight) };
}

/**
 * Identifies the layout a snapshot depends on. Viewport height is deliberately
 * excluded (mobile URL-bar show/hide changes it without reflowing the document).
 */
export function layoutKey(scale: number): string {
  const { width, height } = documentSize();
  return `${width}x${height}@${scale}`;
}

export async function capturePage(
  theme: Theme,
  scale: number,
  maxTextureSize: number,
  pathname = "",
): Promise<Snapshot> {
  const t0 = performance.now();
  const key = `${pathname}|${layoutKey(scale)}`;
  const { width, height } = documentSize();

  // Never exceed what the GPU can hold; the shader handles scale != canvas DPR.
  const safeScale = Math.min(scale, maxTextureSize / Math.max(1, width), maxTextureSize / Math.max(1, height));

  const { default: html2canvas } = await import("html2canvas-pro");
  const canvas = await html2canvas(document.body, {
    scale: safeScale,
    backgroundColor: BACKGROUND[theme],
    x: 0,
    y: 0,
    width,
    height,
    scrollX: 0,
    scrollY: 0,
    windowWidth: width,
    windowHeight: document.documentElement.clientHeight,
    imageTimeout: 4000,
    logging: false,
    useCORS: true,
    onclone: (doc) => {
      doc.documentElement.classList.remove("light", "dark");
      doc.documentElement.classList.add(theme);

      // Force instant CSS style evaluation in the clone (no mid-transition colors).
      const style = doc.createElement("style");
      style.textContent =
        "*, *::before, *::after { transition: none !important; animation-delay: 0s !important; }";
      doc.head.appendChild(style);

      // Guard against 0x0 overlay canvases (e.g. custom cursor before init) crashing drawImage.
      doc.querySelectorAll<HTMLCanvasElement>("canvas").forEach((c) => {
        if (c.width === 0 || c.height === 0) {
          c.setAttribute("data-html2canvas-ignore", "true");
        }
      });
    },
  });

  return { theme, canvas, scale: safeScale, key, ms: performance.now() - t0 };
}
