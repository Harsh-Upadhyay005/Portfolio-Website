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

// Higher values slow down both directions. 1000 ms = 1 second.
const THEME_TRANSITION_MS = 2500;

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

// The curved rings and the reveal edge share the same spoke positions.
function spiderWeb(x: number, y: number, reach: number, theme: Theme) {
  const spokes = Array.from({ length: 22 }, (_, i) => {
    const angle = (i + .16 * Math.sin(i * 2.1)) * Math.PI / 11;
    return { x: Math.cos(angle), y: Math.sin(angle) };
  });
  function point(i: number, radius: number) {
    const p = spokes[i % spokes.length];
    return `${(x + p.x * radius).toFixed(2)} ${(y + p.y * radius).toFixed(2)}`;
  }
  function ring(radius: number) {
    const curves = spokes.map((_, i) => {
      const sag = radius * (.8 + .035 * Math.cos(i * 3));
      return `C${point(i, sag)} ${point(i + 1, sag)} ${point(i + 1, radius)}`;
    });
    return `M${point(0, radius)} ${curves.join(" ")} Z`;
  }

  const outer = reach * 1.32;
  const rays = spokes.map((_, i) => `M${x} ${y} L${point(i, outer)}`);
  const rings = [];
  for (let radius = 28; radius < outer; radius = radius * 1.21 + 22) {
    rings.push(ring(radius));
  }
  const silk = theme === "dark" ? "#fff" : "#000";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${innerWidth}" height="${innerHeight}"
    fill="none" stroke="${silk}" stroke-linejoin="round">
    <path d="${rays.join(" ")}" stroke-width="1.6"/>
    <path d="${rings.join(" ")}" stroke-width="1.2"/>
  </svg>`;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "fixed", inset: "0", zIndex: "2147483647", pointerEvents: "none",
    viewTransitionName: "theme-web",
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
  });
  return { layer, start: `path("${ring(1)}")`, end: `path("${ring(outer)}")` };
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
  const anchor = button ?? document.querySelector<HTMLElement>(".dock-bar [data-theme-toggle]")
    ?? document.querySelector<HTMLElement>("[data-theme-toggle]");
  const rect = anchor?.getBoundingClientRect();
  const x = rect?.width ? rect.left + rect.width / 2 : innerWidth / 2;
  const y = rect?.height ? rect.top + rect.height / 2 : innerHeight / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const web = spiderWeb(x, y, reach, next);
  const transition = document.startViewTransition(() => {
    if (pending !== request) return;
    apply();
    document.body.append(web.layer);
  });
  const cleanup = () => web.layer.remove();
  void transition.finished.then(cleanup, cleanup);
  void transition.ready.then(() => {
    const root = document.documentElement;
    const duration = THEME_TRANSITION_MS;
    const easing = "cubic-bezier(.35, .04, .22, 1)";
    const opaque = { opacity: 1, mixBlendMode: "normal" };
    root.animate([opaque, opaque], {
      pseudoElement: "::view-transition-old(root)", duration,
    });
    root.animate([
      { ...opaque, clipPath: web.start },
      { ...opaque, clipPath: web.end },
    ], {
      pseudoElement: "::view-transition-new(root)", duration, easing,
    });
    // Draw the silk slightly ahead of the changing background.
    root.animate([{ clipPath: web.start }, { clipPath: web.end }], {
      pseudoElement: "::view-transition-new(theme-web)", duration: duration * .765, easing,
    });
    root.animate([
      { opacity: .95 }, { opacity: .78, offset: .48 }, { opacity: 0 },
    ], {
      pseudoElement: "::view-transition-new(theme-web)", duration, fill: "forwards",
    });
  }).catch(() => transition.skipTransition());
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
