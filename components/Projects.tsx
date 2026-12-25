"use client";

import { useState } from "react";
import Link from "next/link";
import { CloudSun, Gamepad2, Layers, PenLine, Video } from "lucide-react";

interface ProjectItem {
  id: string;
  name: string;
  intro: string;
  color: string;
  liveUrl: string;
  githubUrl: string;
  isInternal?: boolean;
  Icon: React.ElementType;
  views: string[][];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "app0",
    name: "BharatSetu",
    intro: "Multi-tenant political CRM for government offices with zero information loss.",
    color: "#6551BB",
    liveUrl: "https://p-crm-platform.vercel.app/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/P-CRM-Platform",
    Icon: Layers,
    views: [
      [
        "Citizen grievance queue",
        "#1042  •  Ward 14 water supply logged",
        "Assigned  •  Field officer notified",
        "Resolved  •  Full audit trail saved",
      ],
      [
        "Multi-tenant architecture",
        "Next.js & TypeScript  •  Role-based portal",
        "Express REST API  •  Tenant isolation",
        "PostgreSQL  •  Tracked escalations",
      ],
    ],
  },
  {
    id: "app1",
    name: "WebMeet",
    intro: "Real-time peer-to-peer video conferencing and instant room chat.",
    color: "#FC792B",
    liveUrl: "https://web-meet-liart.vercel.app/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/WebMeet",
    Icon: Video,
    views: [
      [
        "Live room session",
        "WebRTC P2P  •  HD audio & video stream",
        "Socket.io  •  Instant room messaging",
        "Invite link  •  Zero-setup join",
      ],
      [
        "Real-time pipeline",
        "React client  •  Media stream controls",
        "Signaling server  •  Node.js + Socket.io",
        "Low latency  •  Direct peer connections",
      ],
    ],
  },
  {
    id: "app2",
    name: "Weather Dashboard",
    intro: "Meteorological dashboard delivering live weather, AQI status and 3-day forecasts.",
    color: "#189EDB",
    liveUrl: "https://harsh-upadhyay005.github.io/Weather-App/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/Weather-App",
    Icon: CloudSun,
    views: [
      [
        "Live telemetry",
        "28°C  •  Clear sky & humidity stats",
        "AQI 42  •  Good air quality index",
        "3-Day Outlook  •  Hourly trends",
      ],
      [
        "Frontend stack",
        "React UI  •  Data-centric layout",
        "OpenWeather API  •  Live weather feed",
        "Chart.js  •  Interactive forecasts",
      ],
    ],
  },
  {
    id: "app3",
    name: "Simon Says Matrix",
    intro: "Progressive pattern-recognition memory game with audiovisual feedback.",
    color: "#194CDD",
    liveUrl: "https://harsh-upadhyay005.github.io/SimonSays_/",
    githubUrl: "https://github.com/Harsh-Upadhyay005/SimonSays_",
    Icon: Gamepad2,
    views: [
      [
        "Active round",
        "Level 08  •  Sequence locked",
        "Audiovisual cues  •  Responsive pads",
        "High score  •  Strict step validation",
      ],
      [
        "Core implementation",
        "JavaScript  •  Clean state machine",
        "HTML5 & CSS3  •  Zero dependencies",
        "Instant load  •  Responsive controls",
      ],
    ],
  },
  {
    id: "app4",
    name: "Writing & Portfolio",
    intro: "Personal technical blog and interactive cream-and-grey web portfolio.",
    color: "#E5AD18",
    liveUrl: "/blog",
    githubUrl: "https://github.com/Harsh-Upadhyay005",
    isInternal: true,
    Icon: PenLine,
    views: [
      [
        "Published articles",
        "The Octopus Mind  •  Building with purpose",
        "Rewiring the Brain  •  Systems thinking",
        "Clean reader  •  Tag filters & modal",
      ],
      [
        "Built with",
        "Next.js 16 + React 19  •  App Router",
        "WebGL2 Shader  •  Ink-bleed theme toggle",
        "Bicolor theme  •  Cream & Grey palette",
      ],
    ],
  },
];

function ProjectCard({ project }: { project: ProjectItem }) {
  const [page, setPage] = useState(0);
  const currentView = project.views[page];

  return (
    <article
      id={project.id}
      className="portfolio-card"
      style={{ "--project-color": project.color } as React.CSSProperties}
    >
      <div className="card-row">
        <span
          className="squircle-icon"
          style={{ "--tile-bg": project.color } as React.CSSProperties}
        >
          <project.Icon className="w-[56%] h-[56%]" strokeWidth={2.2} />
        </span>

        <div className="card-row-meta">
          <h3>{project.name}</h3>
          <p>{project.intro}</p>
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => (p + 1) % project.views.length)}
          aria-label={`Next preview of ${project.name}`}
          className="card-row-btn"
        >
          Next preview →
        </button>

        {project.isInternal ? (
          <Link href={project.liveUrl} className="card-row-btn">
            Visit ↗
          </Link>
        ) : (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-row-btn"
          >
            Visit ↗
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="card-row-btn"
        >
          GitHub ↗
        </a>
      </div>

      <div className="stage">
        <div className="stage-window" aria-live="polite">
          <small>
            {project.name} &nbsp;/&nbsp; {page + 1} of {project.views.length}
          </small>
          <b>{currentView[0]}</b>
          {currentView.slice(1).map((row) => (
            <span key={row}>{row}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <h2 id="work" className="mt-[44px] mb-[52px] text-[clamp(32px,6vw,42px)] font-extrabold">
        Things I&apos;ve built
      </h2>
      <div id="cards">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
