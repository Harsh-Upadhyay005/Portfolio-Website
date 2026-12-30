"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Music2, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type { Track } from "@/lib/tracks";
import { MusicTarget } from "./MusicOutlet";
import IronMan from "./IronMan";

type Props = {
  tracks: Track[];
};

function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export default function ScoutPlayer({ tracks }: Props) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const target = useContext(MusicTarget);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const songs = tracks;
  const current = songs[index];

  useEffect(() => {
    if (!open || !panel.current || !anchor.current) return;
    const box = panel.current;
    function positionPanel() {
      if (!anchor.current) return;
      const bounds = anchor.current.getBoundingClientRect();
      const fitsAbove = bounds.top > box.offsetHeight + 24;
      box.style.right = (fitsAbove ? 12 : Math.min(innerWidth - box.offsetWidth - 12, innerWidth - bounds.left + 8)) + "px";
      box.style.bottom = (fitsAbove ? innerHeight - bounds.top + 12 : 12) + "px";
    }
    positionPanel();
    const close = () => setOpen(false);
    window.addEventListener("resize", positionPanel);
    window.addEventListener("scroll", close, { passive: true });
    function dismiss(e: PointerEvent) {
      if (!box.contains(e.target as Node) && !anchor.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        anchor.current?.focus({ preventScroll: true });
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("resize", positionPanel);
      window.removeEventListener("scroll", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open, songs.length, error]);

  function start(song: Track, next: number) {
    const player = audio.current;
    if (!player) return;
    setError(false);
    if (player.getAttribute("src") !== song.url) {
      player.src = song.url;
      setDuration(0);
      setPosition(0);
    } else if (playing) player.currentTime = 0;
    setIndex(next);
    player.play().catch(reason => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  function skip(step: number) {
    if (!songs.length) return;
    const next = (index + step + songs.length) % songs.length;
    start(songs[next], next);
  }

  function togglePlayback() {
    if (!current || !audio.current) return;
    if (audio.current.paused) start(current, index);
    else audio.current.pause();
  }

  const controls = <>
    <input type="range" aria-label="Seek" min={0} max={duration || 1} step={0.1}
      value={position} style={{ "--progress": (duration ? position / duration * 100 : 0) + "%" } as React.CSSProperties} disabled={!duration} onChange={e => {
        if (audio.current) audio.current.currentTime = Number(e.target.value);
        setPosition(Number(e.target.value));
      }}/>
    <div className="scout-transport">
      <span>{time(position)}</span>
      <button disabled={!current} aria-label="Previous track" onClick={() => skip(-1)}><SkipBack size={16}/></button>
      <button disabled={!current} aria-label={playing ? "Pause" : "Play"} onClick={togglePlayback}>
        {playing ? <Pause size={18}/> : <Play size={18}/>}
      </button>
      <button disabled={!current} aria-label="Next track" onClick={() => skip(1)}><SkipForward size={16}/></button>
      <span>{time(duration || current?.duration || 0)}</span>
    </div>
  </>;
  const warning = error && <small role="alert">Couldn’t play this file. Try another track.</small>;

  return (<>
    <IronMan anchor={anchor} open={open} playing={playing} disabled={!current} onToggle={() => {
      setOpen(!open);
      togglePlayback();
    }} />
    <section ref={panel} hidden={!open} id="scout-player" aria-label="My playlist" data-html2canvas-ignore="true">
      <audio ref={audio} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onWaiting={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }}
        onTimeUpdate={e => setPosition(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
        onEnded={() => { setPlaying(false); skip(1); }} />
      <header data-playing={playing}>
        <span aria-hidden="true"><i/><i/><i/></span>
        {playing ? "Now playing" : "My playlist"}
      </header>
      <strong title={current?.title}>{current?.title || "No tracks yet"}</strong>
      <small>{[current?.artist, current?.album].filter(Boolean).join(" \u00b7 ") || "On rotation"}</small>
      {warning}
      {controls}
      <Link href="/music" onClick={() => setOpen(false)}>On rotation <ArrowDown size={12}/></Link>
    </section>
    {target && createPortal(<>
      <div className="now-playing">
        <div key={current?.url} className="record-art" data-album={current?.album}>
          {current?.cover ? <Image unoptimized src={current.cover} width={300} height={300} alt="Album cover"/> :
            <div className="score-cover" aria-hidden="true">
              <span>{current?.artist || "My playlist"}</span>
              <b>{current?.album || <Music2 size={34}/>}</b>
            </div>}
        </div>
        <div className="score-info">
          <small data-active={playing}><i/><i/><i/>{playing ? "Now playing" : "On rotation"}</small>
          <h2>{current?.title || "No tracks yet"}</h2>
          <p>{current ? <>{current.artist}{current.artist && current.album && " · "}<em>{current.album}</em>
            {current.year && `, ${current.year}`}{current.performer && <span>Performed by {current.performer}</span>}</>
            : "Check back later for new music."}</p>
          {warning}
          <div className="score-controls">{controls}</div>
        </div>
      </div>
      <div className="rotation-list" style={{ "--rows": Math.max(1, Math.ceil(songs.length / 2)) } as React.CSSProperties}>
        {songs.map((row, i) => {
          const active = i === index;
          return <button key={row.url} aria-current={active}
            title={[row.title, row.artist].filter(Boolean).join(" · ")}
            onClick={() => active && playing ? audio.current?.pause() : start(row, i)}>
            <span>{String(i + 1).padStart(2,"0")}</span>
            <b>{row.album || row.title}</b>
            <span><em>{row.title}</em>{row.artist && " · " + row.artist}</span>
            <span>{row.duration ? time(row.duration) : active && duration ? time(duration) : "Play"}</span>
          </button>;
        })}
      </div>
    </>, target)}
  </>);
}
