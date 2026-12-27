"use client";

import { useEffect, useRef, useState } from "react";

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function useProjectDock(projects: readonly { id: string }[]) {
  const arc = useRef<HTMLElement>(null);
  const dock = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const source = arc.current;
    const bar = dock.current;
    if (!source || !bar) return;
    const links = Array.from(source.querySelectorAll("a"));
    const cards = projects.map(project => document.getElementById(project.id));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controls = Array.from(bar.children) as HTMLElement[];
    const faces = links.map(link => link.querySelector<HTMLElement>(".arc-face")!);
    let wave = 0;
    let magnified = false;
    let pointerX = 0;

    function magnify() {
      wave = 0;
      magnified = true;
      const rect = bar!.getBoundingClientRect();
      const step = controls[0].offsetWidth + parseFloat(getComputedStyle(bar!).columnGap);
      const items = links.every(link => link.dataset.flight === "landed")
        ? [...faces, ...controls] : controls;
      const right = rect.right - controls[0].offsetWidth / 2 - parseFloat(getComputedStyle(bar!).paddingRight);
      items.forEach((item, i) => {
        const distance = (right - (items.length - 1 - i) * step - pointerX) / step;
        const weight = Math.exp(-distance * distance * .94);
        item.style.setProperty("--zoom", String(1 + .33 * weight));
        item.style.setProperty("--lift", `${-24 * weight}%`);
        item.style.setProperty("--shift", `${Math.sign(distance) * Math.min(1, Math.abs(distance)) * 25 * Math.exp(-distance * distance * .43)}%`);
      });
    }
    function resetWave() {
      if (!wave && !magnified) return;
      magnified = false;
      cancelAnimationFrame(wave);
      wave = 0;
      for (const item of [...faces, ...controls]) {
        for (const key of ["--zoom", "--lift", "--shift"]) item.style.removeProperty(key);
      }
    }
    function move(event: PointerEvent) {
      if (reduced.matches || event.pointerType !== "mouse") return;
      if (event.currentTarget !== bar && (event.currentTarget as HTMLElement).dataset.flight !== "landed") return;
      pointerX = event.clientX;
      if (!wave) wave = requestAnimationFrame(magnify);
    }
    const targets = [bar, ...links];
    for (const target of targets) {
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerleave", resetWave);
    }
    window.addEventListener("scroll", resetWave, { passive: true });
    let frame = 0;
    let last = -1;
    let progress = 0;
    let destination = 0;
    let previousTime = 0;
    let measured = false;
    let initial = true;
    let height = 0;
    let step = 0;
    let size = 0;
    let center = 0;
    let targetY = 0;
    let starts: { x: number; y: number; width: number }[] = [];
    let bounds: { top: number; bottom: number }[] = [];

    // Layout is independent of the transforms applied during flight.
    function measure() {
      if (!source || !bar) return;
      const origin = source.getBoundingClientRect();
      const bottom = bar.getBoundingClientRect();
      height = window.innerHeight;
      size = controls[0].offsetWidth;
      step = size + parseFloat(getComputedStyle(bar).columnGap);
      center = bottom.left + bottom.width / 2;
      targetY = bottom.top + bottom.height / 2;
      starts = links.map(link => {
        const style = getComputedStyle(link);
        const width = link.offsetWidth;
        return {
          x: origin.left + origin.width * parseFloat(style.getPropertyValue("--x")) / 100,
          y: origin.top + window.scrollY + origin.height * parseFloat(style.getPropertyValue("--y")) / 100 + width / 2,
          width,
        };
      });
      bounds = cards.map(card => {
        const rect = card?.getBoundingClientRect();
        return { top: (rect?.top ?? 0) + window.scrollY, bottom: (rect?.bottom ?? 0) + window.scrollY };
      });
    }

    function paint(scroll: number) {
      if (!bar) return;
      bar.style.paddingLeft = `calc(var(--pad) + ${links.length * step * smooth(progress)}px)`;
      links.forEach((link, i) => {
        const t = smooth((progress - i * .032) / (1 - (links.length - 1) * .032));
        const { x, y, width } = starts[i];
        const targetX = center + (i - (links.length + controls.length - 1) / 2) * step;
        const startY = y - Math.min(scroll, height * .14);
        const dx = x + (targetX - x) * t - width / 2;
        const dy = startY + (targetY - startY) * t - width / 2;
        const scale = 1 + (size / width - 1) * t;
        const state = progress === 1 ? "landed" : progress === 0 ? "home" : "moving";
        if (link.dataset.flight !== state) link.dataset.flight = state;
        link.style.transform = progress === 0 ? "" :
          `translate3d(${dx}px,${dy}px,0) rotate(calc(var(--r) * ${1 - t})) scale(${scale})`;
      });
    }

    function render(time: number) {
      frame = 0;
      const resized = !measured;
      if (resized) measure();
      const scroll = window.scrollY;
      // Separate thresholds avoid repeated reversals near the top. Finish each
      // trip on the animation clock even when the wheel or touch gesture stops.
      if (scroll > height * .14) destination = 1;
      else if (scroll < height * .065) destination = 0;
      if (progress !== destination || resized) {
        const elapsed = previousTime ? time - previousTime : 0;
        const delta = Math.sign(destination - progress) * elapsed / 510;
        progress = reduced.matches || initial
          ? destination : Math.max(0, Math.min(1, progress + delta));
        paint(scroll);
        measured = true;
        initial = false;
      }
      previousTime = progress === destination ? 0 : time;
      if (progress !== destination) schedule();

      const next = bounds.findIndex(rect => rect.top <= scroll + height * .6 && rect.bottom > scroll + height * .4);
      if (next !== last) {
        last = next;
        setActive(next);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function resize() {
      measured = false;
      schedule();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(source);
    observer.observe(document.body);
    observer.observe(controls[0]);
    reduced.addEventListener("change", resize);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    render(performance.now());
    return () => {
      resetWave();
      for (const target of targets) {
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerleave", resetWave);
      }
      window.removeEventListener("scroll", resetWave);
      observer.disconnect();
      reduced.removeEventListener("change", resize);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [projects]);
  return { arc, dock, active };
}
