"use client";

import { useEffect, useRef, useState } from "react";
import { chirp } from "@/lib/themeSound";
import ErenYeager from "./WindMage";
import ScoutPlayer from "./ScoutPlayer";
import type { Track } from "@/lib/tracks";
import { usePathname } from "next/navigation";
import "./scout.css";

export default function Scout({ tracks }: { tracks: Track[] }) {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const scout = ref.current;
    if (!scout) return;
    const hero = document.querySelector(".portfolio-header");
    const stops = Array.from(document.querySelectorAll("#skills, #projects, #blog, #contact"));
    let casting: number;
    let landing: number;
    let frame = 0;

    function checkClearance() {
      if (!scout) return;
      if (scout.getAttribute("aria-expanded") === "true") return;
      const rect = scout.getBoundingClientRect();
      const blocked = [0.2, 0.5, 0.8].some(y =>
        document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height * y)
          .some(el => !scout.contains(el) && el.closest("a,button,input,textarea,select,summary,label"))
      );
      scout.toggleAttribute("data-blocked", blocked);
    }

    function position() {
      frame = 0;
      if (!scout) return;
      const atHome = hero && window.scrollY < window.innerHeight * .32;
      const section = stops.filter(el => el.getBoundingClientRect().top < innerHeight * .55).length;
      const place = atHome ? "home" : pathname === "/music" || section % 2 ? "right" : "left";
      if (scout.dataset.place === place) return;
      if (scout.dataset.place && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        scout.dataset.jumping = "true";
        clearTimeout(landing);
        landing = window.setTimeout(() => {
          delete scout.dataset.jumping;
          checkClearance();
        }, 820);
      }
      scout.dataset.place = place;
    }
    function move() {
      if (!scout) return;
      if (scout.getAttribute("aria-expanded") === "true") setOpen(false);
      if (!frame) frame = requestAnimationFrame(position);
      if (!scout.dataset.casting) scout.dataset.casting = "true";
      clearTimeout(casting);
      casting = window.setTimeout(() => {
        delete scout.dataset.casting;
        checkClearance();
      }, 1000);
    }
    position();
    checkClearance();
    function onLanding(event: TransitionEvent) {
      if (event.target === scout) checkClearance();
    }
    scout.addEventListener("transitionend", onLanding);
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", position);
    return () => {
      scout.removeEventListener("transitionend", onLanding);
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", position);
      cancelAnimationFrame(frame);
      clearTimeout(casting);
      clearTimeout(landing);
    };
  }, [pathname]);

  const smileTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(smileTimer.current), []);

  function play() {
    chirp();
    setOpen(value => !value);
    const scout = ref.current;
    if (!scout) return;
    window.clearTimeout(smileTimer.current);
    scout.dataset.playing = "true";
    smileTimer.current = window.setTimeout(() => delete scout.dataset.playing, 1400);
  }

  return (
    <>
    <button ref={ref} className="scout" type="button" aria-label="Eren Yeager’s music player"
      aria-expanded={open} aria-controls="scout-player" data-listening={listening}
      onClick={play} data-html2canvas-ignore="true">
      <span className="scout-note" aria-hidden="true">♫</span>
      <span className="scout-heart" aria-hidden="true">♥</span>
      <ErenYeager />
    </button>
    <ScoutPlayer tracks={tracks} open={open} setOpen={setOpen} setListening={setListening} anchor={ref}/>
    </>
  );
}
