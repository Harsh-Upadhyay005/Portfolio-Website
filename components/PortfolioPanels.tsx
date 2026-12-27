"use client";

import { playPopupSound } from "@/lib/themeSound";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, MapPin, Images, Maximize2, Search, X } from "lucide-react";

// Adapted from ncdai’s Chevrons Up Down icon for a controlled disclosure.
function MenuChevrons({ open }: { open: boolean }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <motion.path animate={{ d: open ? "M7 4L12 9L17 4" : "M7 9L12 4L17 9" }} />
    <motion.path animate={{ d: open ? "M7 20L12 15L17 20" : "M7 15L12 20L17 15" }} />
  </svg>;
}

const sections = [
  ["top","Home"], ["about","About"], ["skills","Skills"],
  ["hackathons","Hackathons"], ["projects","Projects"],
  ["blog","Blog"], ["contact","Contact"],
];

export function SectionMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("");
  function openMenu() {
    dialog.current?.showModal();
    playPopupSound();
    setOpen(true);
  }
  const matches = sections.filter(([,name]) => name.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
    const tick = () => setClock(format.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { clearInterval(timer); window.removeEventListener("keydown", onKey); };
  }, []);
  return <>
    <div className="index-bar">
      <small><MapPin size={16}/> Ghaziabad, IN · {clock}</small>
      <button aria-haspopup="dialog" onClick={openMenu}>Jump to <MenuChevrons open={open}/> <kbd>Ctrl K</kbd></button>
    </div>
    <dialog className="finder" aria-label="Jump to a section" ref={dialog} onClose={() => { setQuery(""); setOpen(false); }}>
      <div><Search size={18}/><input aria-label="Search sections" placeholder="Find a section" value={query}
        onChange={e => setQuery(e.target.value)} onKeyDown={e => {
          if (e.key === "Enter") dialog.current?.querySelector("a")?.click();
        }}/><button aria-label="Close" onClick={() => dialog.current?.close()}><X/></button></div>
      {matches.map(([id, title]) => <a key={id} href={"#" + id} onClick={() => dialog.current?.close()}>{title}<ArrowUpRight size={16}/></a>)}
      {!matches.length && <p>No matching sections.</p>}
    </dialog>
  </>;
}

const snapshot = (number: number) =>
  "/hackathons/WhatsApp Image 2026-12-26 at 1.44.29 AM" + (number ? ` (${number})` : "") + ".jpeg";

const frames = [
  { src: snapshot(1), caption: "At the worktable with my teammates" },
  { src: "/hackathons/Bharat3.jpeg", caption: "India Innovates 2026 at Bharat Mandapam" },
  { src: snapshot(14), caption: "Our team at the RIFT hackathon" },
  { src: snapshot(4), caption: "A team selfie at IIIT Delhi" },
  { src: snapshot(12), caption: "SGU Hack opening session" },
  { src: snapshot(13), caption: "In the audience between sessions" },
  { src: snapshot(0), caption: "A group photo between sessions" },
  { src: snapshot(2), caption: "Team Amogh at Binary Hacks 4.0" },
  { src: snapshot(6), caption: "A full house in the auditorium" },
  { src: snapshot(8), caption: "The IIIT Delhi campus" },
  { src: snapshot(7), caption: "Our HackIIIT participant passes" },
  { src: snapshot(3), caption: "Teams working in the lecture hall" },
  { src: snapshot(10), caption: "Team BharatSetu at India Innovates" },
  { src: "/hackathons/Bharat2.jpeg", caption: "Inside Bharat Mandapam" },
  { src: "/hackathons/Bharat1.jpeg", caption: "The entrance at dusk" },
  { src: "/hackathons/Bharat4.jpeg", caption: "Sunset outside the venue" },
];

export function Album() {
  const [photo, setPhoto] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const change = (step: number) => setPhoto(n => (n + step + frames.length) % frames.length);
  function show(index: number) {
    setPhoto(index);
    modal.current?.showModal();
    playPopupSound();
  }

  return <section id="hackathons" aria-labelledby="album-title">
    <header className="album-heading">
      <h2 id="album-title">Hackathons &amp; IRL</h2>
      <button onClick={() => show(0)}><Images size={17}/> All {frames.length} photos</button>
    </header>
    <div className="event-mosaic">
      {frames.slice(0, 5).map(({ src, caption }, index) => (
        <button key={src} aria-label={`Enlarge photo: ${caption}`} onClick={() => show(index)}>
          <Image src={src} alt={caption} fill sizes={index === 0 ? "(max-width: 680px) 95vw, 500px" : "(max-width: 680px) 46vw, 250px"}/>
          <Maximize2 size={16}/>
        </button>
      ))}
    </div>
    <div className="event-note">
      <div>
        <small>March 2026 &middot; New Delhi</small>
        <h3>India Innovates</h3>
      </div>
      <p>At Bharat Mandapam, my team and I worked on <a href="#app0">BharatSetu <ArrowUpRight size={15}/></a>, a way for government offices to track citizen complaints from the first report to resolution.</p>
    </div>
    <dialog className="lightbox" ref={modal} aria-label="Hackathon photos"
      onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}>
      <button aria-label="Close gallery" onClick={() => modal.current?.close()}><X/></button>
      <div className="album-stage" onTouchStart={e => {
        touch.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }} onTouchEnd={e => {
        if (touch.current === null) return;
        const delta = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(delta) > 45) change(delta < 0 ? 1 : -1);
        touch.current = null;
      }}>
        <Image key={photo} src={frames[photo].src} alt={frames[photo].caption} fill unoptimized/>
      </div>
      <div className="album-buttons">
        <button aria-label="Previous photo" onClick={() => change(-1)}><ArrowLeft size={19}/></button>
        <span aria-live="polite">{photo + 1} / {frames.length} &middot; {frames[photo].caption}</span>
        <button aria-label="Next photo" onClick={() => change(1)}><ArrowRight size={19}/></button>
      </div>
    </dialog>
  </section>;
}

const email = "uharsh328@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  return <section id="contact"><h2>Get in touch</h2>
    <div className="contact-grid">
      <div>
        <small><i/> Open to opportunities</small>
        <h3>What are you working on?</h3>
        <p>Tell me about a project, a role or an idea you’d like to try together.</p>
        <div className="mail"><a href={"mailto:" + email}>{email}</a>
          <button aria-label={copied ? "Copied" : "Copy email"} onClick={async () => {
            try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
            catch { window.prompt("Copy email", email); }
          }}>{copied ? <Check size={17}/> : <Copy size={17}/>}</button>
        </div>
        <div className="networks"><a href="https://www.linkedin.com/in/harshupadhyay005"><Linkedin size={17}/> LinkedIn</a>
          <a href="https://github.com/Harsh-Upadhyay005"><Github size={17}/> GitHub</a></div>
        <p>Request a call</p>
        <div className="chips">{[15,20,45].map(n => <button key={n} onClick={() => {
          setMessage(`Could we schedule a ${n}-minute call? My preferred time and time zone are `);
          document.getElementById("message")?.focus();
        }}>{n} min ↗</button>)}</div>
      </div>
      <form className="surface" onSubmit={e => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = "Portfolio enquiry from " + data.get("name");
        const body = message + "\n\n" + data.get("name") + "\n" + data.get("email");
        window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }}>
        <label>Your name<input required name="name" autoComplete="name" maxLength={80}/></label>
        <label>Email address<input required type="email" name="email" autoComplete="email"/></label>
        <label>Message<textarea id="message" rows={4} required maxLength={1200} value={message} onChange={e => setMessage(e.target.value)}/></label>
        <button className="pill">Open email draft <ArrowUpRight size={18}/></button>
      </form>
    </div>
  </section>;
}
