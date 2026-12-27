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
  return "dark";
}

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  const root = document.documentElement;
  if (root.classList.contains("light")) return "light";
  if (root.classList.contains("dark")) return "dark";
  let saved;
  try { saved = localStorage.getItem("theme"); } catch { /* Storage disabled */ }
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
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
  const points = Array.from({ length: 64 }, (_, i) => {
    const angle = i * Math.PI / 32;
    const ripple = .065 * Math.sin(5 * angle + phase)
      + .045 * Math.cos(9 * angle - phase) + .025 * Math.sin(17 * angle + phase);
    const r = radius * (1 + ripple);
    return { x: x + r * Math.cos(angle), y: y + r * Math.sin(angle) };
  });
  const mid = (i: number) => {
    const a = points[i], b = points[(i + 1) % points.length];
    return [(a.x + b.x) / 2, (a.y + b.y) / 2].join(" ");
  };
  const curves = points.map((p, i) => ["Q", p.x, p.y, mid(i)].join(" "));
  return 'path("M ' + mid(points.length - 1) + " " + curves.join(" ") + ' Z")';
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
