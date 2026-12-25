"use client";

import { useState } from "react";
import { CircleCheck, Pause, Play } from "lucide-react";
import { FaAws } from "react-icons/fa";
import {
  SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiWebrtc, SiNodedotjs,
  SiExpress, SiPython, SiFastapi, SiPostgresql, SiMongodb, SiSupabase,
  SiDocker, SiScikitlearn, SiJavascript, SiHtml5, SiCss3, SiGit, SiGithub,
} from "react-icons/si";

const skills = [
  ["TypeScript", SiTypescript, "#3985dd", "I use shared types to catch mismatches between API responses and the interface."],
  ["React", SiReact, "#19b9df", "I build reusable controls for interactive screens like WebMeet’s call room."],
  ["Next.js", SiNextdotjs, "var(--ink)", "I use server components for content and client components for interactions like this one."],
  ["Tailwind CSS", SiTailwindcss, "#0db6cf", "I use responsive utilities to adapt layouts from phones to wide screens."],
  ["WebRTC", SiWebrtc, "#ed6652", "WebMeet uses peer connections to stream audio and video between browsers."],
  ["Node.js", SiNodedotjs, "#60b149", "I run server-side JavaScript to coordinate calls and real-time chat."],
  ["Express", SiExpress, "var(--ink)", "I build REST endpoints for creating cases, assigning work and tracking updates."],
  ["Python", SiPython, "#539bd6", "I use Python to explore datasets and prototype backend services."],
  ["FastAPI", SiFastapi, "#10b49e", "I define Python API routes with typed inputs and automatic validation."],
  ["PostgreSQL", SiPostgresql, "#548ecc", "I use relational tables to keep complaints, assignments and case histories connected."],
  ["MongoDB", SiMongodb, "#41b55b", "I use document collections for records with nested or changing fields."],
  ["Supabase", SiSupabase, "#32c58c", "I use hosted PostgreSQL to connect web apps to persistent data."],
  ["Docker", SiDocker, "#2496ed", "I package services with their dependencies for consistent local environments."],
  ["AWS", FaAws, "#ee9719", "I explore how to deploy applications and manage cloud resources."],
  ["Scikit-Learn", SiScikitlearn, "#f39736", "I use Python pipelines to prepare data and compare machine learning models."],
  ["JavaScript", SiJavascript, "#f3d517", "I use JavaScript for browser interactions and the sequence logic in Simon Says Matrix."],
  ["HTML5", SiHtml5, "#ef552a", "I use semantic elements to structure pages and make forms accessible."],
  ["CSS3", SiCss3, "#1672bc", "I use responsive grids and keyframes to create layouts and animations like this one."],
  ["Git", SiGit, "#f05032", "I use branches and commits to track changes while developing new features."],
  ["GitHub", SiGithub, "var(--ink)", "I publish my projects and share their source code on GitHub."],
] as const;

const columns = [
  [15, 5, 7, 1, 0],
  [3, 16, 17, 6, 2],
  [10, 13, 9, 18, 11],
  [8, 14, 12, 4, 19],
];

export default function TechnicalSkills() {
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="stack-copy">
        <span className="stack-label"><span aria-hidden="true">✦</span> Tech stack</span>
        <h2 id="skills-title">Key Technologies <em>&amp; Platforms</em></h2>
        <div id="skill-note" aria-live="polite">
          <p key={selected ?? "intro"}>{selected === null
            ? "The tools I use to build web interfaces, connect real-time services and work with data."
            : <><strong>{skills[selected][0]}.</strong> {skills[selected][3]}</>}</p>
        </div>
        <ul className="stack-tags">
          {["Full-stack development", "Data science", "Cloud & DevOps"].map(label =>
            <li key={label}><CircleCheck size={14}/>{label}</li>)}
        </ul>
      </div>
      <div className="stack-panel" data-paused={paused}>
        <div className="stack-window">
          {columns.map(column => (
            <div className="stack-track" key={column[0]}>
              {[false, true].map(copy => (
                <div key={String(copy)} aria-hidden={copy || undefined}>
                  {column.map(index => {
                    const [name, Logo, color] = skills[index];
                    return (
                      <button key={name} type="button" tabIndex={copy ? -1 : 0}
                        aria-pressed={selected === index} aria-controls="skill-note"
                        onClick={() => setSelected(selected === index ? null : index)}>
                        <span><Logo color={color} aria-hidden="true"/></span>{name}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
        <button className="stack-pause" type="button" aria-label={paused ? "Resume icon motion" : "Pause icon motion"}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14}/> : <Pause size={14}/>}
        </button>
      </div>
    </section>
  );
}
