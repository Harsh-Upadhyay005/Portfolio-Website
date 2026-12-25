"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { inkParams } from "@/lib/ink-bleed/params";
import { useTheme } from "./ThemeProvider";

gsap.registerPlugin(MorphSVGPlugin);

const SUN_PATH = "M12 7a5 5 0 1 1 0 10a5 5 0 1 1 0-10z";
const MOON_PATH = "M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a7.2 7.2 0 0 0 9.7 9.7z";

const POSE = {
  // In dark mode, show the Sun icon (click to switch to light); in light mode, show the Moon icon.
  dark: { body: SUN_PATH, rays: { scale: 1, opacity: 1, rotation: 0 }, icon: 0 },
  light: { body: MOON_PATH, rays: { scale: 0.2, opacity: 0, rotation: -60 }, icon: -25 },
} as const;

interface ThemeToggleButtonProps {
  className?: string;
}

export default function ThemeToggleButton({ className = "" }: ThemeToggleButtonProps) {
  const { theme, toggleCount, toggleTheme } = useTheme();
  const svgRef = useRef<SVGSVGElement>(null);
  const bodyRef = useRef<SVGPathElement>(null);
  const raysRef = useRef<SVGGElement>(null);
  const lastToggleCountRef = useRef(toggleCount);

  useEffect(() => {
    const svg = svgRef.current;
    const body = bodyRef.current;
    const raysGroup = raysRef.current;
    if (!svg || !body || !raysGroup) return;

    const rays = Array.from(raysGroup.querySelectorAll<SVGLineElement>("line"));
    const pose = POSE[theme];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isUserToggle = toggleCount !== lastToggleCountRef.current;
    lastToggleCountRef.current = toggleCount;

    if (!isUserToggle || reduced) {
      gsap.set(body, { morphSVG: pose.body });
      gsap.set(rays, { ...pose.rays, svgOrigin: "12 12" });
      gsap.set(svg, { rotation: pose.icon, transformOrigin: "50% 50%" });
      return;
    }

    const duration = Math.max(0.45, inkParams.duration * 0.65);
    const tl = gsap.timeline({ defaults: { duration, ease: "power2.out" } });
    tl.to(body, { morphSVG: { shape: pose.body, shapeIndex: "auto" } }, 0);
    tl.to(rays, { ...pose.rays, svgOrigin: "12 12", stagger: duration * 0.035 }, 0);
    tl.to(svg, { rotation: pose.icon, transformOrigin: "50% 50%" }, 0);
    tl.timeScale(inkParams.timeScale);

    return () => {
      tl.kill();
    };
  }, [theme, toggleCount]);

  return (
    <button
      type="button"
      data-ink-toggle
      onClick={(e) => toggleTheme(e)}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "dark"}
      title="Toggle theme (T)"
      className={className}
    >
      <svg
        ref={svgRef}
        className={`w-4 h-4 overflow-visible transition-colors ${
          theme === "dark" ? "text-[#F4EFE6]" : "text-[#4B4E54]"
        }`}
        viewBox="0 0 24 24"
        width="16"
        height="16"
        aria-hidden="true"
      >
        <path ref={bodyRef} d={theme === "dark" ? SUN_PATH : MOON_PATH} fill="currentColor" />
        <g
          ref={raysRef}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.58" y1="4.58" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.42" y2="19.42" />
          <line x1="4.58" y1="19.42" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.42" y2="4.58" />
        </g>
      </svg>
    </button>
  );
}
