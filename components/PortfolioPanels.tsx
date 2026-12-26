"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, MapPin, Maximize2, Search, X } from "lucide-react";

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
        else { dialog.current?.showModal(); setOpen(true); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { clearInterval(timer); window.removeEventListener("keydown", onKey); };
  }, []);
  return <>
    <div className="index-bar">
      <small><MapPin size={16}/> Ghaziabad, IN · {clock}</small>
      <button aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); setOpen(true); }}>Jump to <MenuChevrons open={open}/> <kbd>Ctrl K</kbd></button>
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

const frames = [
  { file: 3, caption: "The India Innovates stage" },
  { file: 2, caption: "Inside the exhibition hall" },
  { file: 1, caption: "The entrance at dusk" },
  { file: 4, caption: "Sunset outside the venue" },
];

export function Album() {
  const [photo, setPhoto] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const change = (step: number) => setPhoto(n => (n + step + frames.length) % frames.length);
  const controls = <div className="album-buttons">
    <button aria-label="Previous photo" onClick={() => change(-1)}><ArrowLeft size={19}/></button>
    <span aria-live="polite">{photo + 1} / {frames.length} · {frames[photo].caption}</span>
    <button aria-label="Next photo" onClick={() => change(1)}><ArrowRight size={19}/></button>
  </div>;
  return <section id="hackathons">
    <h2>Hackathons &amp; IRL</h2>
    <div className="event-pass surface">
      <div className="event-copy">
        <small><span/> Hackathon · March 2026</small>
        <h3>India Innovates</h3>
        <p>What happens after a citizen files a complaint? I built BharatSetu to help government teams assign each case, follow up on delays and record the outcome.</p>
        <a href="#app0">Explore BharatSetu <ArrowUpRight size={17}/></a>
      </div>
      <div className="event-stub" aria-hidden="true">
        <b>MAR</b><strong>2026</strong><i/>INDIA INNOVATES
      </div>
      <div className="photo-strip">
        {frames.map(({file, caption}, index) => (
          <button key={file} aria-label={`Enlarge photo: ${caption}`} onClick={() => {
            setPhoto(index);
            modal.current?.showModal();
          }}>
            <Image src={`/hackathons/Bharat${file}.jpeg`} alt={caption} width={530} height={430} sizes="(max-width: 650px) 45vw, 260px"/>
            <Maximize2 size={17}/>
          </button>
        ))}
      </div>
    </div>
    <dialog className="lightbox" ref={modal} aria-label="Hackathon photos" onKeyDown={e => {
      if (e.key === "ArrowLeft") change(-1);
      if (e.key === "ArrowRight") change(1);
    }}>
      <button aria-label="Close gallery" onClick={() => modal.current?.close()}><X/></button>
      <Image key={photo} src={`/hackathons/Bharat${frames[photo].file}.jpeg`} alt={frames[photo].caption} width={1400} height={1000} unoptimized/>
      {controls}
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
