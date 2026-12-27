"use client";

import { playPopupSound } from "@/lib/themeSound";

import { useRef } from "react";
import { ArrowUpRight, Github, Play, X } from "lucide-react";
import { PROJECTS } from "./Projects";

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const { id, name, intro, liveUrl, githubUrl, isInternal, demo } = project;
  const thumbnail = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  function stopPreview() {
    const video = thumbnail.current;
    if (video && !video.paused) {
      video.pause();
      video.currentTime = 0;
    }
  }

  return (
    <article id={id} className="demo-card">
      <button
        className="demo-cover"
        aria-label={`Play ${name} demo, 10 seconds`}
        onPointerEnter={event => {
          if (event.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            void thumbnail.current?.play().catch(() => {});
          }
        }}
        onPointerLeave={stopPreview}
        onClick={() => {
          stopPreview();
          dialog.current?.showModal();
          playPopupSound();
          void player.current?.play().catch(() => {});
        }}
      >
        <video ref={thumbnail} muted loop playsInline preload="none" poster={demo + ".jpg"} src={demo + ".mp4"} aria-hidden />
        <span><Play size={11} fill="currentColor" /> 0:10</span>
      </button>
      <div className="demo-body">
        <h3><a href={liveUrl} target={isInternal ? undefined : "_blank"} rel="noreferrer">
          {name} <ArrowUpRight size={17} />
        </a></h3>
        {githubUrl && <a className="demo-source" aria-label={`${name} source on GitHub`} href={githubUrl} target="_blank" rel="noreferrer"><Github size={17} /></a>}
        <p>{intro}</p>
      </div>
      <dialog ref={dialog} className="demo-dialog" aria-label={name + " demo"}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          if (player.current) {
            player.current.pause();
            player.current.currentTime = 0;
          }
        }}>
        <div><strong>{name}</strong><button aria-label="Close demo" onClick={() => dialog.current?.close()}><X size={20} /></button></div>
        <video ref={player} controls muted playsInline preload="none" poster={demo + ".jpg"} src={demo + ".mp4"} />
      </dialog>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="projects" className="work">
      <h2>Projects</h2>
      <div className="demo-grid">
        {PROJECTS.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
