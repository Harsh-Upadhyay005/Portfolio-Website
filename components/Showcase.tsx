"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CloudSun, Github, Maximize2, X } from "lucide-react";
import { PROJECTS } from "./Projects";

const buildNotes: Record<string, string> = {
  app0: "A complaint can change hands several times. The portal keeps the assignment history together while separating each office’s records.",
  app1: "Socket.IO helps participants find one another. Once connected, the browsers exchange audio and video directly through WebRTC.",
  app2: "The dashboard pairs current conditions with a forecast chart so you can compare the next few days without switching screens.",
  app3: "The game checks every input against the sequence as you play. Completing a round adds one more step to remember.",
  app4: "The dock measures each project icon’s position and moves the same link as you scroll, keeping its keyboard focus intact.",
};

const exhibits: Record<string, {
  category: string;
  description: string;
  stack: string[];
  screenshot?: string;
  tint: string;
}> = {
  app0: {
    category: "Civic tech",
    description: "A shared workspace for government offices to assign complaints, track deadlines and follow each case through resolution.",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
    screenshot: "/projects/BharatSetu.png",
    tint: "#a693fa",
  },
  app1: {
    category: "Real-time communication",
    description: "Start a video call with a single link, then share messages in the room while you talk.",
    stack: ["React", "WebRTC", "Node.js", "Socket.IO"],
    screenshot: "/projects/video-conferencing.png",
    tint: "#ffad75",
  },
  app2: {
    category: "Data visualization",
    description: "Check local air quality, compare hourly temperatures and plan ahead with a three-day forecast.",
    stack: ["React", "Chart.js", "OpenWeather"],
    tint: "#7ccaff",
  },
  app3: {
    category: "Browser game",
    description: "Watch the pads light up and repeat the pattern. Each round adds one more step to remember.",
    stack: ["JavaScript", "HTML", "CSS"],
    tint: "#ff95bd",
  },
  app4: {
    category: "Writing",
    description: "My collection of essays on learning, technology and how we think, alongside the portfolio you’re exploring.",
    stack: ["Next.js", "TypeScript", "Motion"],
    tint: "#5ad6b8",
  },
};

function ProjectArt({ id, name }: { id: string; name: string }) {
  const shot = exhibits[id].screenshot;
  if (shot) return (
    <span className="browser-frame">
      <span className="browser-bar"><i/><i/><i/></span>
      <Image src={shot} alt={`${name} interface`} width={1440} height={720} sizes="(max-width: 760px) 92vw, 650px"/>
    </span>
  );
  if (id === "app2") return (
    <span className="weather-art">
      <span><CloudSun size="1.35em"/>28°</span>
      <svg viewBox="0 0 300 64" fill="none" aria-hidden>
        <path d="M0 50 Q35 49 60 34 T120 10 T180 20 T240 40 T300 54" stroke="#77d4ff" strokeWidth="3"/>
        {[[0,50],[60,34],[120,10],[180,20],[240,40],[300,54]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="4" fill="white"/>)}
      </svg>
      <span>{["8am","10am","12pm","2pm","4pm","6pm"].map(t => <b key={t}>{t}</b>)}</span>
    </span>
  );
  if (id === "app3") return <span className="matrix-art"><i/><i/><i/><i/></span>;
  return <span className="essay-art">
    <Image src="/blogs/octopus.png" alt="" width={300} height={240}/>
    <span><small>4 min read</small>Why You Need to Be an Octopus in the AI Era</span>
  </span>;
}

function ProjectCard({ project, number }: { project: (typeof PROJECTS)[number]; number: number }) {
  const { id, Icon, name, liveUrl, githubUrl, isInternal } = project;
  const { category, stack, description, tint } = exhibits[id];
  const preview = useRef<HTMLDialogElement>(null);

  return (
    <article id={id} className="work-card" style={{ "--tint": tint } as React.CSSProperties}>
      <button className="exhibit" aria-label={`Enlarge ${name} preview`} onClick={() => preview.current?.showModal()}>
        <ProjectArt id={id} name={name}/>
        <Maximize2 className="expand-icon" size={35}/>
      </button>
      <div className="project-copy">
        <small><Icon size={17}/> {category}<span>0{number}</span></small>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul>{stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <div className="project-actions">
          <a className="pill" href={liveUrl} target={isInternal ? undefined : "_blank"} rel="noreferrer">
            {isInternal ? "Read blog" : "View live"} <ArrowUpRight size={17}/>
          </a>
          <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={17}/>{isInternal ? "GitHub" : "Source"}</a>
        </div>
        <details>
          <summary>Behind the build</summary>
          <p>{buildNotes[id]}</p>
        </details>
      </div>
      <dialog ref={preview} aria-label={name} className="project-zoom" onClick={e => {
        if (e.target === e.currentTarget) preview.current?.close();
      }}>
        <button aria-label="Close preview" onClick={() => preview.current?.close()}><X size={20}/></button>
        <ProjectArt id={id} name={name}/>
      </dialog>
    </article>
  );
}

export default function Showcase() {
  const [featured, setFeatured] = useState(false);
  useEffect(() => {
    function revealTarget() {
      if (!featured || !PROJECTS.slice(3).some(p => location.hash === "#" + p.id)) return;
      setFeatured(false);
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    }
    window.addEventListener("hashchange", revealTarget);
    return () => window.removeEventListener("hashchange", revealTarget);
  }, [featured]);
  return (
    <section id="projects" className="work" data-featured={featured}>
      <div className="project-heading">
        <h2>Projects</h2>
        <div className="segments">
          <button aria-pressed={featured} onClick={() => {
            if (PROJECTS.slice(3).some(p => location.hash === "#" + p.id)) history.replaceState(history.state, "", "#projects");
            setFeatured(true);
          }}>Featured</button>
          <button aria-pressed={!featured} onClick={() => setFeatured(false)}>All projects</button>
        </div>
      </div>
      <div className="work-grid">
        {PROJECTS.map((project, i) => <ProjectCard number={i + 1} key={project.id} project={project} />)}
      </div>
    </section>
  );
}
