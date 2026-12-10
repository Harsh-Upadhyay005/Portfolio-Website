import gsap from "gsap";
import { capturePage, layoutKey, renderScale } from "./capture";
import { inkParams } from "./params";
import { InkRenderer, type InkFrame, type InkSource } from "./renderer";
import type { Point, Theme } from "./types";

const EASE = "power2.inOut";
const RESIZE_DEBOUNCE_MS = 250;
const SCROLL_RECAPTURE_MS = 600;
const INITIAL_CAPTURE_DELAY_MS = 1200;

export const SPREAD = { growth: 0.7, cleanupFrom: 0.55, cleanupReach: 0.4, cleanupPow: 2 };

type ActiveFrame = Omit<InkFrame, "progress" | "radius" | "time" | "cleanup">;

export interface InkTransitionOptions {
  canvas: HTMLCanvasElement;
  getTheme: () => Theme;
  applyTheme: (theme: Theme) => void;
  getPathname?: () => string;
  getDefaultOrigin?: () => Point;
}

/**
 * Orchestrates the ink-bleed theme transition:
 *  1. pre-captures snapshots of both themes on the GPU
 *  2. on toggle, covers the page with the "from" snapshot, flips the live DOM underneath,
 *     spreads the ink from click coordinates, then fades the overlay away
 *  3. if toggled mid-spread, freezes the current composite frame and spreads the next ink over it
 *  4. falls back to a smooth CSS colour cross-fade without WebGL2, with reduced motion, or before capture finishes
 */
export class InkTransition {
  private readonly renderer: InkRenderer | null;
  private readonly getTheme: () => Theme;
  private readonly applyTheme: (theme: Theme) => void;
  private readonly getPathname: () => string;
  private readonly getDefaultOrigin?: () => Point;
  private readonly reducedMotion: MediaQueryList;

  private readonly state = { progress: 0, time: 0 };
  private tween: gsap.core.Tween | null = null;
  private fade: gsap.core.Tween | null = null;
  private frame: ActiveFrame | null = null;
  private cssFadeTimer = 0;

  private captureGen = 0;
  private capturing = false;
  private captureQueued = false;
  private resizeTimer = 0;
  private scrollTimer = 0;
  private lastCaptureScrollY = 0;
  private destroyed = false;

  private resizeObserver: ResizeObserver | null = null;
  private readonly handleResize: () => void;
  private readonly handleScroll: () => void;
  private readonly handleMotionChange: () => void;

  constructor(opts: InkTransitionOptions) {
    this.getTheme = opts.getTheme;
    this.applyTheme = opts.applyTheme;
    this.getPathname = opts.getPathname ?? (() => window.location.pathname);
    this.getDefaultOrigin = opts.getDefaultOrigin;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    this.renderer = InkRenderer.create(opts.canvas);

    this.handleResize = () => {
      this.renderer?.resize(renderScale());
      if (this.frame) this.draw();
      this.scheduleCapture(RESIZE_DEBOUNCE_MS);
    };

    this.handleScroll = () => {
      if (!this.renderer || this.reducedMotion.matches || this.frame) return;
      if (Math.abs(window.scrollY - this.lastCaptureScrollY) > window.innerHeight * 0.55) {
        window.clearTimeout(this.scrollTimer);
        this.scrollTimer = window.setTimeout(() => {
          this.renderer?.invalidate();
          this.scheduleCapture(0);
        }, SCROLL_RECAPTURE_MS);
      }
    };

    this.handleMotionChange = () => {
      this.scheduleCapture(0);
    };

    if (!this.renderer) {
      document.documentElement.dataset.ink = "css";
      return;
    }

    document.documentElement.dataset.ink = "webgl";
    this.renderer.resize(renderScale());
    this.renderer.watchContext(
      () => this.cancel(),
      () => this.scheduleCapture(0),
    );

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.reducedMotion.addEventListener("change", this.handleMotionChange);

    this.resizeObserver = new ResizeObserver(() => this.scheduleCapture(RESIZE_DEBOUNCE_MS));
    this.resizeObserver.observe(document.body);

    void document.fonts.ready.then(() => {
      if (!this.destroyed) this.scheduleCapture(INITIAL_CAPTURE_DELAY_MS);
    });
  }

  get isWebGL(): boolean {
    return this.renderer !== null;
  }

  get isAnimating(): boolean {
    return this.frame !== null;
  }

  invalidate(): void {
    if (this.destroyed) return;
    this.renderer?.invalidate();
    this.scheduleCapture(150);
  }

  toggle(point?: Point): void {
    if (this.destroyed) return;
    const current = this.getTheme();
    const to: Theme = current === "dark" ? "light" : "dark";
    const renderer = this.renderer;
    const scale = renderScale();
    const pathname = this.getPathname();
    const key = `${pathname}|${layoutKey(scale)}`;
    const interrupting = this.frame !== null;

    const canAnimate =
      renderer !== null &&
      !renderer.isLost &&
      !this.reducedMotion.matches &&
      renderer.hasValid(to, key) &&
      (interrupting || renderer.hasValid(current, key));

    if (!canAnimate || !renderer) {
      this.cancel();
      this.crossFade(to);
      if (renderer && !this.reducedMotion.matches) this.scheduleCapture(0);
      return;
    }

    let from: InkSource = current;
    if (interrupting) {
      this.tween?.kill();
      this.fade?.kill();
      this.tween = this.fade = null;
      renderer.resize(scale);
      const frozen = this.currentFrame();
      from = frozen && renderer.freeze(frozen) ? "composite" : current;
    }

    const center = point ?? this.defaultCenter();
    const maxDist = farthestCorner(center);
    const frameSeed = randomSeed();
    this.frame = { from, to, center, maxDist, seed: frameSeed };
    this.state.progress = 0;
    this.state.time = 0;

    renderer.resize(scale);
    this.draw();
    gsap.set(renderer.canvas, { opacity: 1 });
    renderer.canvas.classList.add("is-active");
    this.applyTheme(to);

    const duration = inkParams.duration;
    this.tween = gsap.to(this.state, {
      progress: 1,
      duration,
      ease: EASE,
      onUpdate: () => {
        this.state.time = this.tween?.time() ?? 0;
        this.draw();
      },
      onComplete: () => this.finish(),
    });
    this.tween.timeScale(inkParams.timeScale);
  }

  destroy(): void {
    this.destroyed = true;
    this.captureGen++;
    window.clearTimeout(this.resizeTimer);
    window.clearTimeout(this.scrollTimer);
    window.clearTimeout(this.cssFadeTimer);
    this.tween?.kill();
    this.fade?.kill();
    this.tween = null;
    this.fade = null;
    this.frame = null;
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
    this.reducedMotion.removeEventListener("change", this.handleMotionChange);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.renderer?.canvas.classList.remove("is-active");
    this.renderer?.destroy();
  }

  private defaultCenter(): Point {
    if (this.getDefaultOrigin) return this.getDefaultOrigin();
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }

  private currentFrame(): InkFrame | null {
    if (!this.frame) return null;
    const { progress, time } = this.state;
    const { maxDist } = this.frame;
    const linear = Math.min(1, time / inkParams.duration);
    const ramp = Math.max(0, (linear - SPREAD.cleanupFrom) / (1 - SPREAD.cleanupFrom));
    const cleanup =
      ramp ** SPREAD.cleanupPow * maxDist * SPREAD.cleanupReach +
      Math.max(0, (linear - 0.97) / 0.03) * maxDist;
    return { ...this.frame, progress, time, radius: progress * maxDist * SPREAD.growth, cleanup };
  }

  private draw(): void {
    const frame = this.currentFrame();
    if (this.renderer && frame) this.renderer.draw(frame);
  }

  private finish(): void {
    const canvas = this.renderer?.canvas;
    this.tween = null;
    if (!canvas || this.destroyed) return;
    this.fade = gsap
      .to(canvas, {
        opacity: 0,
        duration: inkParams.fadeOut,
        ease: "power1.out",
        onComplete: () => this.hide(),
      })
      .timeScale(inkParams.timeScale);
  }

  private hide(): void {
    this.fade = null;
    this.frame = null;
    this.renderer?.canvas.classList.remove("is-active");
    if (this.captureQueued && !this.destroyed) this.scheduleCapture(0);
  }

  private cancel(): void {
    if (!this.frame) return;
    this.tween?.kill();
    this.fade?.kill();
    this.tween = null;
    this.hide();
  }

  private crossFade(to: Theme): void {
    const root = document.documentElement;
    const duration = inkParams.cssFadeDuration / Math.max(0.1, inkParams.timeScale);
    root.classList.add("theme-fade");
    root.style.setProperty("--theme-fade", `${duration}s`);
    this.applyTheme(to);
    window.clearTimeout(this.cssFadeTimer);
    this.cssFadeTimer = window.setTimeout(() => {
      root.classList.remove("theme-fade");
      if (this.captureQueued && !this.destroyed) this.scheduleCapture(0);
    }, duration * 1000 + 50);
  }

  private scheduleCapture(delay: number): void {
    if (this.destroyed) return;
    window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => {
      if (this.destroyed) return;
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => void this.captureAll(), { timeout: 1500 });
      } else {
        void this.captureAll();
      }
    }, delay);
  }

  private async captureAll(): Promise<void> {
    const renderer = this.renderer;
    if (!renderer || renderer.isLost || this.reducedMotion.matches || this.destroyed) return;

    if (this.capturing || this.frame || document.documentElement.classList.contains("theme-fade")) {
      this.captureQueued = true;
      return;
    }

    const scale = renderScale();
    const pathname = this.getPathname();
    const key = `${pathname}|${layoutKey(scale)}`;
    const current = this.getTheme();
    const other: Theme = current === "dark" ? "light" : "dark";
    const themes: Theme[] = [current, other].filter((t) => !renderer.hasValid(t, key));
    this.captureQueued = false;
    if (themes.length === 0) return;

    const gen = ++this.captureGen;
    this.capturing = true;
    try {
      for (const theme of themes) {
        if (this.destroyed || gen !== this.captureGen) return;
        const snap = await capturePage(theme, scale, renderer.maxTextureSize, pathname);
        if (this.destroyed || gen !== this.captureGen) return;
        const latestKey = `${this.getPathname()}|${layoutKey(renderScale())}`;
        if (snap.key !== latestKey) {
          this.captureQueued = true;
          break;
        }
        renderer.upload(snap);
        this.lastCaptureScrollY = window.scrollY;
        // Yield briefly between captures so main-thread animations stay smooth.
        await new Promise((r) => window.setTimeout(r, 60));
      }
    } catch (err) {
      console.error("[ink] capture failed", err);
    } finally {
      this.capturing = false;
    }
    if (this.captureQueued && !this.destroyed) this.scheduleCapture(RESIZE_DEBOUNCE_MS);
  }
}

function farthestCorner(p: Point): number {
  const w = document.documentElement.clientWidth;
  const h = document.documentElement.clientHeight;
  return (
    Math.max(
      Math.hypot(p.x, p.y),
      Math.hypot(w - p.x, p.y),
      Math.hypot(p.x, h - p.y),
      Math.hypot(w - p.x, h - p.y),
    ) + 4
  );
}

function randomSeed(): InkFrame["seed"] {
  return { x: Math.random() * 64 - 32, y: Math.random() * 64 - 32, angle: Math.random() * Math.PI * 2 };
}
