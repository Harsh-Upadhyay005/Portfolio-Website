"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { InkTransition } from "@/lib/ink-bleed/inkTransition";
import { playThemeSound } from "@/lib/themeSound";
import type { Point, Theme } from "@/lib/ink-bleed/types";

type ToggleTrigger = ReactMouseEvent<HTMLElement> | Point | undefined;

interface ThemeContextType {
  theme: Theme;
  toggleCount: number;
  toggleTheme: (trigger?: ToggleTrigger) => void;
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
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getToggleCountSnapshot(): number {
  return toggleCount;
}

function getServerToggleCountSnapshot(): number {
  return 0;
}

function applyDomTheme(nextTheme: Theme, isUserToggle: boolean): void {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(nextTheme);
  localStorage.setItem("theme", nextTheme);
  if (isUserToggle) {
    toggleCount += 1;
    playThemeSound(nextTheme);
  }
  listeners.forEach((listener) => listener());
}

function findVisibleToggleCenter(): Point {
  const buttons = document.querySelectorAll<HTMLElement>("[data-ink-toggle]");
  for (const btn of buttons) {
    const r = btn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function extractPoint(trigger?: ToggleTrigger): Point | undefined {
  if (!trigger) return undefined;
  if ("x" in trigger && "y" in trigger) {
    return { x: trigger.x, y: trigger.y };
  }
  if (trigger.detail === 0 || (trigger.clientX === 0 && trigger.clientY === 0)) {
    const r = trigger.currentTarget?.getBoundingClientRect?.();
    if (r && r.width > 0 && r.height > 0) {
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return undefined;
  }
  return { x: trigger.clientX, y: trigger.clientY };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const currentToggleCount = useSyncExternalStore(
    subscribeTheme,
    getToggleCountSnapshot,
    getServerToggleCountSnapshot,
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inkRef = useRef<InkTransition | null>(null);
  const pathname = usePathname();
  const pathnameRef = useRef<string>(pathname);

  useEffect(() => {
    const initial = getThemeSnapshot();
    const root = document.documentElement;
    if (!root.classList.contains(initial)) {
      root.classList.remove("light", "dark");
      root.classList.add(initial);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ink = new InkTransition({
      canvas,
      getTheme: getThemeSnapshot,
      applyTheme: (nextTheme) => applyDomTheme(nextTheme, true),
      getPathname: () => pathnameRef.current,
      getDefaultOrigin: findVisibleToggleCenter,
    });
    inkRef.current = ink;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TEXT_ENTRY)) return;
      if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        ink.toggle();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      ink.destroy();
      if (inkRef.current === ink) inkRef.current = null;
    };
  }, []);

  useEffect(() => {
    pathnameRef.current = pathname;
    inkRef.current?.invalidate();
  }, [pathname]);

  const toggleTheme = useCallback((trigger?: ToggleTrigger) => {
    const point = extractPoint(trigger);
    if (inkRef.current) {
      inkRef.current.toggle(point);
      return;
    }
    applyDomTheme(getThemeSnapshot() === "dark" ? "light" : "dark", true);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleCount: currentToggleCount, toggleTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <canvas
        ref={canvasRef}
        className="ink-canvas"
        aria-hidden="true"
        data-html2canvas-ignore="true"
      />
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
