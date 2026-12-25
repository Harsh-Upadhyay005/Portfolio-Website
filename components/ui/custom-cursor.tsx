"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type CometMode = "classic" | "dotted" | "fire";

const modeNames: Record<CometMode, string> = {
  classic: "Classic Comet",
  dotted: "Dotted Trail",
  fire: "Fire Comet",
};

interface Dot {
  x: number;
  y: number;
  life: number;
}

const cursorModeListeners = new Set<() => void>();

function subscribeCursorMode(listener: () => void): () => void {
  cursorModeListeners.add(listener);
  return () => {
    cursorModeListeners.delete(listener);
  };
}

function getCursorModeSnapshot(): CometMode {
  if (typeof window === "undefined") return "classic";
  const saved = localStorage.getItem("comet_cursor_mode") as CometMode | null;
  return saved && modeNames[saved] ? saved : "classic";
}

function getServerCursorModeSnapshot(): CometMode {
  return "classic";
}

function subscribeCoarsePointer(listener: () => void): () => void {
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

function getCoarsePointerSnapshot(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

function getServerCoarsePointerSnapshot(): boolean {
  return false;
}

export default function CustomCursor() {
  const mode = useSyncExternalStore(
    subscribeCursorMode,
    getCursorModeSnapshot,
    getServerCursorModeSnapshot,
  );
  const isMobile = useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getServerCoarsePointerSnapshot,
  );
  const [showControls, setShowControls] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const lastPos = useRef({ x: -100, y: -100 });
  const lastDotPos = useRef({ x: -100, y: -100 });
  const modeRef = useRef<CometMode>(mode);

  const dotsRef = useRef<Dot[]>([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (typeof window === "undefined" || isMobile) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isRunning) {
        isRunning = true;
        animFrameId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const TRAIL_LENGTH = 10;
    const points = Array.from({ length: TRAIL_LENGTH }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    }));

    const updateChain = (ease: number) => {
      const { x: mouseX, y: mouseY } = mousePos.current;
      points[0].x += (mouseX - points[0].x) * ease;
      points[0].y += (mouseY - points[0].y) * ease;
      for (let i = 1; i < points.length; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * ease;
        points[i].y += (points[i - 1].y - points[i].y) * ease;
      }
    };

    let animFrameId = 0;
    let isRunning = true;

    const draw = () => {
      const { x: mouseX, y: mouseY } = mousePos.current;
      const currentMode = modeRef.current;
      const head = headRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (head) {
        head.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      let active = Math.hypot(mouseX - lastPos.current.x, mouseY - lastPos.current.y) > 0.1;

      if (currentMode === "classic") {
        if (head) {
          head.style.background =
            "radial-gradient(circle,#fff 0%,#00f0ff 60%,transparent 75%)";
        }
        updateChain(0.45);
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const t = i / points.length;
          const width = Math.max(0.5, 7 * (1 - t));
          const alpha = Math.max(0, 1 - t * 1.1);
          const hue = 190 + t * 70;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `hsla(${hue},100%,60%,${alpha * 0.28})`;
          ctx.lineWidth = width * 2.2;
          ctx.stroke();

          ctx.strokeStyle = `hsla(${hue},100%,65%,${alpha})`;
          ctx.lineWidth = width;
          ctx.stroke();
        }
        const tail = points[points.length - 1];
        if (Math.hypot(mouseX - tail.x, mouseY - tail.y) > 0.5) active = true;
      }

      if (currentMode === "dotted") {
        if (head) {
          head.style.background =
            "radial-gradient(circle,#fff 0%,#39ff14 60%,transparent 75%)";
        }
        const dist = Math.hypot(
          mouseX - lastDotPos.current.x,
          mouseY - lastDotPos.current.y
        );
        if (dist > 10) {
          dotsRef.current.push({ x: mouseX, y: mouseY, life: 1 });
          lastDotPos.current = { x: mouseX, y: mouseY };
        }
        dotsRef.current.forEach((d) => (d.life -= 0.025));
        for (let i = dotsRef.current.length - 1; i >= 0; i--) {
          if (dotsRef.current[i].life <= 0) dotsRef.current.splice(i, 1);
        }
        dotsRef.current.forEach((d) => {
          const size = Math.max(1, 6 * d.life);
          ctx.beginPath();
          ctx.arc(d.x, d.y, size * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(110,100%,55%,${d.life * 0.25})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(110,100%,55%,${d.life})`;
          ctx.fill();
        });
        if (dotsRef.current.length > 0) active = true;
      }

      if (currentMode === "fire") {
        if (head) {
          head.style.background =
            "radial-gradient(circle,#fff 0%,#ffcc00 50%,transparent 75%)";
        }
        updateChain(0.4);
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const t = i / points.length;
          const width = Math.max(0.5, 9 * (1 - t));
          const alpha = Math.max(0, 1 - t * 1.1);
          const hue = 50 - t * 50;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `hsla(${hue},100%,50%,${alpha * 0.28})`;
          ctx.lineWidth = width * 2.2;
          ctx.stroke();

          ctx.strokeStyle = `hsla(${hue},100%,55%,${alpha})`;
          ctx.lineWidth = width;
          ctx.stroke();
        }
        const tail = points[points.length - 1];
        if (Math.hypot(mouseX - tail.x, mouseY - tail.y) > 0.5) active = true;
      }

      lastPos.current = { x: mouseX, y: mouseY };
      if (active) {
        animFrameId = requestAnimationFrame(draw);
      } else {
        isRunning = false;
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  const changeMode = (newMode: CometMode) => {
    modeRef.current = newMode;
    dotsRef.current = [];
    if (typeof window !== "undefined") {
      localStorage.setItem("comet_cursor_mode", newMode);
    }
    cursorModeListeners.forEach((listener) => listener());
  };

  return (
    <>
      {/* Hide native cursor on desktop */}
      <style dangerouslySetInnerHTML={{
        __html: `
          *, *::before, *::after {
            cursor: none !important;
          }
        `
      }} />

      {/* Canvas for Comet Trails */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9990]"
      />

      {/* Glowing Head Dot */}
      <div
        ref={headRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[9999] will-change-transform shadow-lg"
      />

      {/* Floating Mode Switcher Button & Menu */}
      <div className="fixed bottom-5 right-5 z-[10000] flex flex-col items-end gap-2 pointer-events-auto select-none">
        {showControls && (
          <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-md border border-[#DED5C5] dark:border-[#494B52] rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
            {(Object.keys(modeNames) as CometMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => changeMode(m)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                  mode === m
                    ? "bg-[#4B4E54] text-[#F7F2E9] dark:bg-[#F4EFE6] dark:text-[#2C2D30] shadow-md scale-105 font-bold"
                    : "text-[#63676E] hover:text-[#43464B] hover:bg-[#EFE8DA] dark:text-[#D3CBBF] dark:hover:text-[#F4EFE6] dark:hover:bg-[#3E4045]"
                }`}
              >
                {modeNames[m]}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#FBF8F1]/85 hover:bg-[#EFE8DA] dark:bg-[#35373B]/85 dark:hover:bg-[#3E4045] backdrop-blur-md border border-[#DED5C5] dark:border-[#494B52] text-xs text-[#43464B] dark:text-[#F4EFE6] rounded-full shadow-xl transition-all hover:scale-105"
          title="Change Cursor Trail"
        >
          <span className="w-2 h-2 rounded-full bg-[#43464B] dark:bg-[#F4EFE6] animate-pulse" />
          <span>Trail: <strong className="text-[#43464B] dark:text-[#F4EFE6] font-semibold">{modeNames[mode]}</strong></span>
          <span className="text-[10px] text-[#6D7178] dark:text-[#CFC6B8]">{showControls ? "▲" : "▼"}</span>
        </button>
      </div>
    </>
  );
}
