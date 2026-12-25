"use client";

import { useEffect, useRef, useState } from "react";
import { chirp } from "@/lib/themeSound";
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
    const cat = ref.current;
    if (!cat) return;
    const hero = document.querySelector(".portfolio-header");
    const stops = Array.from(document.querySelectorAll("#skills, #projects, #blog, #contact"));
    let walking: number;
    let landing: number;
    let frame = 0;

    function checkClearance() {
      if (!cat) return;
      if (cat.getAttribute("aria-expanded") === "true") return;
      const rect = cat.getBoundingClientRect();
      const blocked = [0.2, 0.5, 0.8].some(y =>
        document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height * y)
          .some(el => !cat.contains(el) && el.closest("a,button,input,textarea,select,summary,label"))
      );
      cat.toggleAttribute("data-blocked", blocked);
    }

    function position() {
      frame = 0;
      if (!cat) return;
      const atHome = hero && window.scrollY < window.innerHeight * .32;
      const section = stops.filter(el => el.getBoundingClientRect().top < innerHeight * .55).length;
      const place = atHome ? "home" : pathname === "/music" || section % 2 ? "right" : "left";
      if (cat.dataset.place === place) return;
      if (cat.dataset.place) {
        cat.dataset.jumping = "true";
        clearTimeout(landing);
        landing = window.setTimeout(() => {
          delete cat.dataset.jumping;
          checkClearance();
        }, 820);
      }
      cat.dataset.place = place;
    }
    function move() {
      setOpen(false);
      if (!frame) frame = requestAnimationFrame(position);
      if (!cat) return;
      cat.dataset.walking = "true";
      clearTimeout(walking);
      walking = window.setTimeout(() => {
        delete cat.dataset.walking;
        checkClearance();
      }, 320);
    }
    position();
    checkClearance();
    cat.addEventListener("transitionend", checkClearance);
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => {
      cat.removeEventListener("transitionend", checkClearance);
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
      cancelAnimationFrame(frame);
      clearTimeout(walking);
      clearTimeout(landing);
    };
  }, [pathname]);

  function play() {
    chirp();
    setOpen(value => !value);
    const cat = ref.current;
    if (!cat || cat.dataset.playing) return;
    cat.dataset.playing = "true";
    window.setTimeout(() => delete cat.dataset.playing, 950);
  }

  return (
    <>
    <button ref={ref} className="scout" type="button" aria-label="Scout’s music player"
      aria-expanded={open} aria-controls="scout-player" data-listening={listening}
      onClick={play} data-html2canvas-ignore="true">
      <span className="scout-note" aria-hidden="true">♫</span>
      <span className="scout-heart" aria-hidden="true">♥</span>
      <svg viewBox="0 0 120 124" aria-hidden="true" fill="#f59a42" stroke="#382435"
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <g className="scout-tail">
          <path d="M53 95Q22 119 10 88Q5 67 17 68Q27 69 22 83Q22 99 45 86Z"/>
          <path d="M10 79Q8 67 17 68Q25 69 23 78Z" fill="#fff1ce"/>
          <path d="M13 92L22 89M22 101L27 95" stroke="#91422b" strokeWidth="5"/>
        </g>
        <g className="scout-legs">
          <path d="M43 90L39 106Q32 116 45 116H57L60 92Z" fill="#fff1ce"/>
          <path d="M62 91L64 116H80Q89 113 78 106L76 91Z" fill="#fff1ce"/>
        </g>
        <g className="scout-body">
          <path d="M41 65Q26 68 28 87Q29 96 39 93L47 83Z" fill="#359990"/>
          <ellipse cx="36" cy="93" rx="8" ry="7" fill="#fff0d7"/>
          <path d="M43 63C35 76 31 96 42 103Q60 110 80 103C90 97 84 75 76 63Z" fill="#61cfc0"/>
          <path d="M39 97Q60 104 82 97" fill="none" stroke="#278e82" strokeWidth="3"/>
          <path d="M60 72L64 79L72 80L66 86L67 94L60 90L53 94L54 86L48 80L56 79Z" fill="#ffdb66" strokeWidth="2"/>
          <g className="scout-paw">
            <path d="M78 71Q84 82 92 77L99 88Q87 102 76 87" fill="#43b8aa"/>
            <path d="M86 78C82 70 87 62 94 64C100 60 109 66 108 74Q108 86 96 87Q89 87 86 78Z" fill="#fff0d7"/>
            <g stroke="none" fill="#f38d88">
              <ellipse cx="97" cy="78" rx="5" ry="4"/>
              <circle cx="91" cy="72" r="2"/><circle cx="97" cy="69" r="2"/><circle cx="103" cy="72" r="2"/>
            </g>
          </g>
          <path d="M36 54C19 65 34 76 48 74L60 70L73 74Q98 75 85 55Z" fill="#88e6d0"/>
          <g className="scout-head">
            <path d="M21 31L24 8Q25 0 34 5L49 14Q60 11 71 14L87 5Q95 0 96 10L99 31C113 57 91 69 60 69S8 57 21 31Z" fill="#fff0d7"/>
            <path d="M23 31L26 8Q27 3 33 6L49 16L60 14Q57 32 40 43Q31 49 20 46Q19 39 23 31Z" stroke="none"/>
            <path d="M72 15L88 6Q94 3 94 11L97 31Q80 32 72 15Z" fill="#705451" stroke="none"/>
            <path d="M31 24L32 13L41 19M80 19L89 12L90 24" fill="#ff9694" stroke="none"/>
            <path d="M45 17L48 23M38 21L41 27" stroke="#c66932" strokeWidth="3"/>
            <g className="scout-headphones">
              <path d="M24 38C20 -6 100 -6 96 38" strokeWidth="8" fill="none"/>
              <path d="M24 38C20 -6 100 -6 96 38" strokeWidth="4" stroke="#719eff" fill="none"/>
              {[17,90].map(x => <g key={x}>
                <rect x={x} y="29" width="13" height="24" rx="6" fill="#8664ee"/>
                <path d={`M${x+6} 38v7`} stroke="#adf3ff" strokeWidth="3"/>
              </g>)}
            </g>
            <g stroke="none" fill="#ee8272">
              <ellipse cx="39" cy="49" rx="6" ry="3"/><ellipse cx="83" cy="49" rx="6" ry="3"/>
            </g>
            <g className="scout-eyes" fill="#302339">
              {[45,77].map(x => <g key={x}>
                <ellipse cx={x} cy="38" rx="7" ry="8" strokeWidth="1.5"/>
                <circle cx={x-2} cy="36" r="2.5" fill="white" stroke="none"/>
                <circle cx={x+2} cy="42" r="1.3" fill="#ffd194" stroke="none"/>
              </g>)}
            </g>
            <path className="scout-smile" d="M39 41Q45 30 51 41M71 41Q77 30 83 41" fill="none" strokeWidth="4"/>
            <path className="scout-smile" d="M56 53Q61 68 66 53Z" fill="#ff7a92" strokeWidth="2"/>
            <path d="M58 47H64L61 50Z"/>
            <path d="M54 52Q57 56 61 51Q65 56 68 52M34 49L19 47M34 54L20 56M87 49L101 46M87 54L100 56" fill="none" strokeWidth="2"/>
          </g>
        </g>
      </svg>
    </button>
    <ScoutPlayer tracks={tracks} open={open} setOpen={setOpen} setListening={setListening} anchor={ref}/>
    </>
  );
}
