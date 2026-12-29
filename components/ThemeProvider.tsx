"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import { playThemeSound } from "@/lib/themeSound";
import type { Theme } from "@/lib/ink-bleed/types";

interface ThemeContextType {
  theme: Theme;
  toggleCount: number;
  toggleTheme: (button?: HTMLElement) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const TEXT_ENTRY =
  'input:not([type="range"]):not([type="checkbox"]):not([type="button"]), textarea, select, [contenteditable="true"]';

const listeners = new Set<() => void>();
let toggleCount = 0;

function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return getServerThemeSnapshot();
  const root = document.documentElement;
  if (root.classList.contains("light")) return "light";
  if (root.classList.contains("dark")) return "dark";
  let saved;
  try { saved = localStorage.getItem("theme"); } catch { /* Storage disabled */ }
  if (saved === "light" || saved === "dark") return saved;
  return getServerThemeSnapshot();
}

function getToggleCountSnapshot(): number {
  return toggleCount;
}

function getServerToggleCountSnapshot(): number {
  return 0;
}

// The browser may defer the update until after another keypress.
let pending: { theme: Theme } | undefined;

// Join adjacent midpoints with quadratic curves to keep the ink edge rounded.
function inkPath(x: number, y: number, radius: number, phase: number) {
  const count = 160;
  const points = Array.from({ length: count }, (_, i) => {
    const angle = i * 2 * Math.PI / count;
    const ripple = .09 * Math.sin(5 * angle + phase)
      + .065 * Math.cos(9 * angle - phase)
      + .05 * Math.sin(17 * angle + phase)
      + .045 * Math.cos(31 * angle - phase)
      + .035 * Math.sin(53 * angle + phase);
    // Soften the deepest gaps at the last keyframe to clear every corner.
    const r = radius * (1 + ripple * (phase === 3 ? .5 : 1));
    return { x: x + r * Math.cos(angle), y: y + r * Math.sin(angle) };
  });
  const mid = (i: number) => {
    const a = points[i], b = points[(i + 1) % points.length];
    return [(a.x + b.x) / 2, (a.y + b.y) / 2].join(" ");
  };
  const curves = points.map((p, i) => ["Q", p.x, p.y, mid(i)].join(" "));
  // Keep the same clockwise subpaths in every frame so droplets interpolate
  // smoothly and merge into the main ink instead of cutting holes in it.
  const drops = Array.from({ length: 48 }, (_, i) => {
    const angle = i * 2.399963; // Golden angle distributes the spray.
    const distance = radius * (1.14 + .15 * Math.sin(i * 7.3) - .09 * phase);
    const cx = x + distance * Math.cos(angle);
    const cy = y + distance * Math.sin(angle);
    const d = Math.min(radius, 580) * (.012 + .008 * Math.cos(i * 4.7));
    return [
      "M", cx + d, cy,
      "q", 0, d, -d, d, -d, 0, -d, -d,
      0, -d, d, -d, d, 0, d, d, "Z",
    ].join(" ");
  });
  return 'path("M ' + mid(count - 1) + " " + curves.join(" ") + " Z " + drops.join(" ") + '")';
}

function toggleTheme(button?: HTMLElement) {
  const current = pending?.theme ?? getThemeSnapshot();
  const next = current === "dark" ? "light" : "dark";
  const request: { theme: Theme } = { theme: next };
  pending = request;
  // Start audio inside the user gesture, before the browser captures the view.
  playThemeSound(next);
  const apply = () => {
    if (pending !== request) return;
    pending = undefined;
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(next);
    try { localStorage.setItem("theme", next); } catch { /* Session only */ }
    toggleCount += 1;
    listeners.forEach(listener => listener());
  };

  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  const anchor = button ?? document.querySelector<HTMLElement>(".portfolio-dock [data-ink-toggle]");
  const rect = anchor?.getBoundingClientRect();
  const x = rect?.width ? rect.left + rect.width / 2 : innerWidth / 2;
  const y = rect?.height ? rect.top + rect.height / 2 : innerHeight / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const transition = document.startViewTransition(apply);
  void transition.ready.then(() => {
    // Override the browser's default crossfade for the entire spread.
    const duration = 1350;
    const opaque = { opacity: 1, mixBlendMode: "normal" };
    document.documentElement.animate([opaque, opaque], {
      pseudoElement: "::view-transition-old(root)",
      duration,
    });
    // The extra radius clears the farthest corner even at a trough.
    document.documentElement.animate([
      { ...opaque, clipPath: inkPath(x, y, 1, 0) },
      { ...opaque, clipPath: inkPath(x, y, reach * .48, 1.5) },
      { ...opaque, clipPath: inkPath(x, y, reach * 1.2, 3) },
    ], {
      pseudoElement: "::view-transition-new(root)",
      duration,
      easing: "cubic-bezier(.32, .05, .24, 1)",
    });
  }).catch(() => {
    // A second toggle may have already interrupted this transition.
    transition.skipTransition();
  });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const currentToggleCount = useSyncExternalStore(
    subscribeTheme,
    getToggleCountSnapshot,
    getServerToggleCountSnapshot,
  );
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", theme === "dark" ? "#1c1c1f" : "#eee4d1",
    );
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.add(getThemeSnapshot());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TEXT_ENTRY)) return;
      if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleCount: currentToggleCount, toggleTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
