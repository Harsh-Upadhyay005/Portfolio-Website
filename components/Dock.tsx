"use client";

import { Home, FolderGit2, Activity, Briefcase, BookOpen, Mail } from "lucide-react";
import ThemeToggleButton from "./ThemeToggleButton";

const dockLinks = [
  { label: "Top", href: "#top", Icon: Home },
  { label: "Projects", href: "#projects", Icon: FolderGit2 },
  { label: "Stack", href: "#github", Icon: Activity },
  { label: "Experience", href: "#experience", Icon: Briefcase },
  { label: "Writing", href: "#blog", Icon: BookOpen },
  { label: "Hire", href: "#hire", Icon: Mail },
];

export default function Dock() {
  return (
    <nav
      aria-label="Dock"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4"
    >
      <div className="dock-bar pointer-events-auto flex items-center gap-1.5 rounded-[1.35rem] p-1.5 sm:gap-2 sm:p-2">
        {dockLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            className="group relative flex size-10 sm:size-11 items-center justify-center rounded-xl bg-[var(--card)]/75 border border-[var(--line)] text-[var(--ink)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:scale-110 active:scale-95"
          >
            <item.Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            <span className="dock-tip">{item.label}</span>
          </a>
        ))}

        <div className="dock-line mx-0.5 h-7 w-px shrink-0" aria-hidden="true" />

        <div className="group relative flex items-center">
          <ThemeToggleButton className="flex size-10 sm:size-11 items-center justify-center rounded-xl bg-[var(--card)]/75 border border-[var(--line)] text-[var(--ink)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:scale-110 active:scale-95 cursor-pointer" />
          <span className="dock-tip">Theme (T)</span>
        </div>
      </div>
    </nav>
  );
}
