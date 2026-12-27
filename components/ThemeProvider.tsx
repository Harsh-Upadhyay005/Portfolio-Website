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
  toggleTheme: () => void;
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

function toggleTheme() {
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
  // Only capture the visible viewport when the user actually switches themes.
  const transition = document.startViewTransition(apply);
  // A subsequent toggle can interrupt the crossfade.
  void transition.ready.catch(() => {});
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
