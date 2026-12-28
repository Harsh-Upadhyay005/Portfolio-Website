"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpenText, CloudSunRain, FileText, Joystick, Landmark, MonitorPlay } from "lucide-react";
import { SiGithub, SiLeetcode, SiLinkedin, SiX } from "react-icons/si";
import { useProjectDock } from "./useProjectDock";
import Navbar from "./Navbar";
import ThemeToggleButton from "./ThemeToggleButton";

const NAV_PROJECTS = [
  { id: "app0", name: "BharatSetu", Icon: Landmark },
  { id: "app1", name: "WebMeet", Icon: MonitorPlay },
  { id: "app2", name: "Weather Dashboard", Icon: CloudSunRain },
  { id: "app3", name: "Simon Says Matrix", Icon: Joystick },
  { id: "app4", name: "Writing & Portfolio", Icon: BookOpenText },
];

const SOCIALS = [
  { name: "Twitter (X)", href: "https://twitter.com/HarshUpadhyay005", Icon: SiX, color: "#080809", x: "10%", y: "50%", r: "-10deg" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/harshupadhyay005", Icon: SiLinkedin, color: "#0a66c2", x: "35%", y: "5%", r: "6deg" },
  { name: "LeetCode", href: "https://leetcode.com/u/inx8Cyf9qH/", Icon: SiLeetcode, color: "#ffa116", x: "65%", y: "5%", r: "-6deg" },
  { name: "GitHub", href: "https://github.com/Harsh-Upadhyay005", Icon: SiGithub, color: "#24292f", x: "90%", y: "50%", r: "10deg" },
];

export default function Hero() {
  const { arc, dock, active } = useProjectDock(NAV_PROJECTS);

  return (
    <>
    <Navbar project={NAV_PROJECTS[active]} />
    <header className="portfolio-header">
      <a className="phone-status" href="#contact">Open for work</a>
      <nav ref={arc} id="arc" className="arc-wrap" aria-label="Social links">
        {SOCIALS.map(({ name, href, Icon, color, x, y, r }, index) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="arc-item"
            style={
              {
                "--tile": color,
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
            <span className="arc-face"><Icon size="54%" aria-hidden="true" /></span>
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
        I’m Harsh. I build web apps
        <br />
        from front to back.
      </h1>

      <p className="mx-auto max-w-[38rem] text-[17px] sm:text-[18px] text-[var(--sub)]">
        Full-stack developer and data science student building interactive websites.
      </p>

      <div className="social-links flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[15px] font-bold">
        <a href="/Resume-final(2)%20(1).pdf" target="_blank" rel="noopener noreferrer"><FileText size={17}/>Resume</a>
        <Link href="/blog" className="text-[var(--sub)] hover:text-[var(--ink)] hover:-translate-y-0.5 transition-all">
          Blog
        </Link>
      </div>

      <nav ref={dock} className="portfolio-dock" aria-label="Appearance">
        <ThemeToggleButton className="cursor-pointer [&>svg]:w-5 [&>svg]:h-5" />
      </nav>
    </header>
    </>
  );
}
