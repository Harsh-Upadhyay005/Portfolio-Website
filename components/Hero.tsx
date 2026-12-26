"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpenText, CalendarDays, CloudSunRain, Copy, FileText, Github, Joystick, Landmark, Linkedin, MonitorPlay } from "lucide-react";
import { useProjectDock } from "./useProjectDock";
import Navbar from "./Navbar";
import ThemeToggleButton from "./ThemeToggleButton";
import { notifyToast } from "./ToastOutput";

const EMAIL = "uharsh328@gmail.com";

const ARC_ITEMS = [
  { id: "app0", name: "BharatSetu", x: "8%", y: "53%", r: "-10deg", Icon: Landmark },
  { id: "app1", name: "WebMeet", x: "22%", y: "15%", r: "6deg", Icon: MonitorPlay },
  { id: "app2", name: "Weather Dashboard", x: "50%", y: "0%", r: "0deg", Icon: CloudSunRain },
  { id: "app3", name: "Simon Says Matrix", x: "78%", y: "15%", r: "-8deg", Icon: Joystick },
  { id: "app4", name: "Writing & Portfolio", x: "92%", y: "53%", r: "9deg", Icon: BookOpenText },
];

export default function Hero() {
  const { arc, dock, active } = useProjectDock();
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      notifyToast("Email copied");
    } catch {
      window.prompt("Copy this address", EMAIL);
    }
  };

  return (
    <>
    <Navbar project={ARC_ITEMS[active]} />
    <header className="portfolio-header">
      <a className="phone-status" href="#contact">Open for work</a>
      <nav ref={arc} id="arc" className="arc-wrap" aria-label="Jump to project">
        {ARC_ITEMS.map(({ id, name, x, y, r, Icon }, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={index === active ? "location" : undefined}
            aria-label={name}
            className="arc-item"
            style={
              {
                "--x": x,
                "--y": y,
                "--r": r,
                "--order": index,
                rotate: "0deg",
                transition: "none",
                animation: "none",
              } as React.CSSProperties
            }
          >
            <span className="arc-face"><Icon className="w-[54%] h-[54%]" strokeWidth={2.2} /></span>
          </a>
        ))}

        <Image
          src="/frontface.png"
          alt="Harsh Upadhyay"
          width={240}
          height={240}
          priority
          className="arc-portrait"
        />
      </nav>

      <h1 className="mx-auto mt-6 mb-4 text-[clamp(29px,7vw,56px)] font-extrabold">
        I’m Harsh. I build apps
        <br />
        from front to back.
      </h1>

      <p className="mx-auto max-w-[38rem] text-[17px] sm:text-[18px] text-[var(--sub)]">
        Full-stack developer and data science student building tools for the web.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <a className="portfolio-btn ink" href="#contact">
          <CalendarDays size={16} />
          Book a call
        </a>
        <button type="button" className="portfolio-btn" onClick={handleCopyEmail}>
          <Copy size={16} />
          Copy email
        </button>
      </div>

      <div className="social-links flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[15px] font-bold">
        <a href="/Resume-final(2)%20(1).pdf" target="_blank" rel="noopener noreferrer"><FileText size={17}/>Resume</a>
        <a
          href="https://twitter.com/HarshUpadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform"
        >
          𝕏
        </a>
        <a
          href="https://www.linkedin.com/in/harshupadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--sub)] hover:text-[var(--ink)] hover:-translate-y-0.5 transition-all"
        >
          <Linkedin size={17} /> LinkedIn
        </a>
        <a
          href="https://github.com/Harsh-Upadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform"
        >
          <Github size={17} /> GitHub
        </a>
        <Link href="/blog" className="text-[var(--sub)] hover:text-[var(--ink)] hover:-translate-y-0.5 transition-all">
          Blog
        </Link>
      </div>

      <nav ref={dock} className="portfolio-dock" aria-label="Social links and appearance">
        <a href="https://twitter.com/HarshUpadhyay005" aria-label="X" target="_blank" rel="noreferrer">
          𝕏
        </a>
        <a href="https://www.linkedin.com/in/harshupadhyay005" aria-label="LinkedIn" target="_blank" rel="noreferrer">
          <Linkedin size="54%" />
        </a>
        <a href="https://github.com/Harsh-Upadhyay005" aria-label="GitHub" target="_blank" rel="noreferrer">
          <Github size="58%" />
        </a>
        <ThemeToggleButton className="cursor-pointer [&>svg]:w-5 [&>svg]:h-5" />
      </nav>
    </header>
    </>
  );
}
