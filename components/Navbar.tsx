"use client";

import { playPopupSound } from "@/lib/themeSound";

import Image from "next/image";
import { useState, type ElementType } from "react";
import ThemeToggleButton from "./ThemeToggleButton";

type Project = { name: string; id: string; Icon: ElementType };

export default function Navbar({ project }: { project?: Project }) {
  const [open, setOpen] = useState(false);
  function expand() {
    if (!open && navigator.userActivation?.hasBeenActive) playPopupSound();
    setOpen(true);
  }
  return (
    <nav className="work-notch" aria-label="Portfolio" data-open={open}
    onPointerEnter={event => { if (event.pointerType === "mouse") expand(); }}
    onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
    onKeyDown={event => {
      if (event.key === "Escape") setOpen(false);
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
    <button className="notch-summary" aria-expanded={open} onClick={() => open ? setOpen(false) : expand()}>
      {project ? <strong key={project.id}>
        <project.Icon size={18} />{project.name}
      </strong> : <strong key="home">
        <Image src="/frontface.png" alt="" width={24} height={24} />
        Harsh Upadhyay
        <span>Open for work</span>
      </strong>}
    </button>
    <div inert={!open} onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}>
      <a href="#projects">Projects</a>
      <a href="#contact">Book a call</a>
      <ThemeToggleButton />
    </div>
    </nav>
  );
}

