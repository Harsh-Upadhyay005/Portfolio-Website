"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Lightbulb,
  Rocket,
  Code2,
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Zap,
  ShieldCheck,
  Cpu,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Flame,
  Globe2,
  Terminal
} from "lucide-react";

export default function About() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");

  // Live India Time (IST)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("uharsh328@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const highlights = [
    {
      icon: Zap,
      title: "Performance & Scale",
      description: "Optimized bundle sizes, lightning-fast rendering, and sub-second load times.",
      color: "text-[#43464B] bg-[#EFE8DA] border-[#DDD4C3] dark:text-[#F4EFE6] dark:bg-[#3E4045] dark:border-[#4E5057]",
    },
    {
      icon: ShieldCheck,
      title: "Clean Architecture",
      description: "Type-safe APIs, maintainable component patterns, and resilient state management.",
      color: "text-[#43464B] bg-[#EFE8DA] border-[#DDD4C3] dark:text-[#F4EFE6] dark:bg-[#3E4045] dark:border-[#4E5057]",
    },
    {
      icon: Cpu,
      title: "Real-Time & AI",
      description: "WebSockets, WebRTC peer-to-peer pipelines, and intelligent data-driven solutions.",
      color: "text-[#43464B] bg-[#EFE8DA] border-[#DDD4C3] dark:text-[#F4EFE6] dark:bg-[#3E4045] dark:border-[#4E5057]",
    },
  ];

  const stats = [
    { label: "Projects Completed", value: "15+", detail: "Full-stack & UI experiments" },
    { label: "Hackathons", value: "4+", detail: "Fast-paced building sprints" },
    { label: "Core Tech Stack", value: "10+", detail: "Modern web & data tools" },
    { label: "Clean Code Mindset", value: "100%", detail: "Reliability & maintainability" },
  ];

  const interestTags = [
    "Full-Stack Engineering",
    "System Design",
    "Real-Time WebRTC",
    "Data Science & AI",
    "Interactive UI/UX",
    "Open Source",
    "Cloud & DevOps",
    "Hackathons",
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#F5F0E6] via-[#F8F3EA] to-[#F5F0E6] dark:from-[#2C2D30] dark:via-[#313337] dark:to-[#2C2D30] transition-colors relative overflow-hidden contain-paint"
    >
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#E2D8C7]/35 dark:bg-[#3F4147]/25 rounded-full blur-[140px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-[#D8CBB8]/35 dark:bg-[#494B52]/25 rounded-full blur-[140px] pointer-events-none transform-gpu" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DED4C2]/20 dark:bg-[#3A3C41]/20 rounded-full blur-[160px] pointer-events-none transform-gpu" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DA] dark:bg-[#3A3C41] border border-[#DDD4C3] dark:border-[#4E5057] text-[#4B4E54] dark:text-[#F4EFE6] text-xs sm:text-sm font-semibold mb-3 shadow-xs">
            <User className="w-4 h-4" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#43464B] dark:text-[#F4EFE6] tracking-tight mb-4">
            About{" "}
            <span className="text-[#6B6F76] dark:text-[#D5CBB9]">
              Me
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#63676E] dark:text-[#D3CBBF] max-w-2xl mx-auto">
            Turning ambitious ideas into robust, high-performance web applications with{" "}
            <span className="font-semibold text-[#43464B] dark:text-[#F4EFE6]">
              clean code and modern architecture
            </span>
            .
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* 1. Main Bio & Story Card (8 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 flex flex-col justify-between rounded-3xl bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-xl border border-[#E0D7C6] dark:border-[#47494F] p-6 sm:p-8 md:p-10 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-all duration-300 transform-gpu"
          >
            {/* Ambient inner card glow */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-br from-[#D8CBB8]/25 via-[#E5DCCB]/15 to-transparent dark:from-[#494B52]/25 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

            <div className="relative z-10">
              {/* Badge */}
              <div className="flex items-center gap-2 mb-5">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#43464B] dark:bg-[#F4EFE6] animate-pulse" />
                <span className="text-xs uppercase font-bold tracking-widest text-[#63676E] dark:text-[#D3CBBF]">
                  Engineering &amp; Passion
                </span>
              </div>

              {/* Main Headline */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#43464B] dark:text-[#F4EFE6] leading-tight mb-5 tracking-tight">
                I am a{" "}
                <span className="text-[#6B6F76] dark:text-[#D5CBB9]">
                  Full-Stack Developer
                </span>{" "}
                crafting seamless web experiences from database to pixels.
              </h3>

              {/* Bio Paragraphs */}
              <div className="space-y-4 text-[#63676E] dark:text-[#D8CFC2] text-sm sm:text-base md:text-lg leading-relaxed font-normal">
                <p>
                  Specializing in{" "}
                  <strong className="font-semibold text-[#3D4045] dark:text-[#F5EFE6]">
                    TypeScript, React, Next.js, Node.js, Express, and Python
                  </strong>
                  , I bridge the gap between intuitive visual design and scalable backend engineering.
                </p>
                <p>
                  Whether it&apos;s building real-time video conferencing platforms with{" "}
                  <span className="font-medium text-[#43464B] dark:text-[#F4EFE6]">WebRTC &amp; WebSockets</span>,
                  engineering multi-tenant CRM systems with robust PostgreSQL databases, or training machine learning models,
                  I focus on writing clean, modular, and reliable code.
                </p>
              </div>
            </div>

            {/* Bottom Value Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-6 mt-6 border-t border-[#E2D9C8] dark:border-[#47494F] relative z-10">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-xs sm:text-sm font-semibold text-[#4B4E54] dark:text-[#EFE8DC] shadow-xs hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors">
                <div className="p-1 rounded-full bg-[#DFD5C3] dark:bg-[#4B4E54] text-[#43464B] dark:text-[#F4EFE6]">
                  <GraduationCap size={14} />
                </div>
                <span>Continuous Learner</span>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-xs sm:text-sm font-semibold text-[#4B4E54] dark:text-[#EFE8DC] shadow-xs hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors">
                <div className="p-1 rounded-full bg-[#DFD5C3] dark:bg-[#4B4E54] text-[#43464B] dark:text-[#F4EFE6]">
                  <Lightbulb size={14} />
                </div>
                <span>Problem Solver</span>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-xs sm:text-sm font-semibold text-[#4B4E54] dark:text-[#EFE8DC] shadow-xs hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors">
                <div className="p-1 rounded-full bg-[#DFD5C3] dark:bg-[#4B4E54] text-[#43464B] dark:text-[#F4EFE6]">
                  <Rocket size={14} />
                </div>
                <span>Rapid Prototyping</span>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-xs sm:text-sm font-semibold text-[#4B4E54] dark:text-[#EFE8DC] shadow-xs hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors">
                <div className="p-1 rounded-full bg-[#DFD5C3] dark:bg-[#4B4E54] text-[#43464B] dark:text-[#F4EFE6]">
                  <Code2 size={14} />
                </div>
                <span>Clean Architecture</span>
              </div>
            </div>
          </motion.div>

          {/* 2. "AT A GLANCE" Quick Facts & Live Status Card (4 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col justify-between rounded-3xl bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-xl border border-[#E0D7C6] dark:border-[#47494F] p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-all duration-300 transform-gpu"
          >
            {/* Ambient corner glow */}
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-[#D8CBB8]/25 dark:bg-[#494B52]/25 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E2D9C8] dark:border-[#47494F]">
                <h3 className="text-xs uppercase font-bold tracking-widest text-[#6D7178] dark:text-[#CFC6B8]">
                  AT A GLANCE
                </h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-[#43464B] dark:text-[#F4EFE6] text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#43464B] dark:bg-[#F4EFE6] animate-pulse" />
                  Active
                </div>
              </div>

              {/* Status Items List */}
              <div className="space-y-4">

                {/* Row 1: ROLE */}
                <div className="flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#F2ECE0] dark:hover:bg-[#3E4045]/60 transition-colors">
                  <div className="p-2.5 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-[#43464B] dark:text-[#F4EFE6] shrink-0">
                    <Code2 size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-[#6D7178] dark:text-[#CFC6B8]">
                      ROLE
                    </span>
                    <span className="text-sm font-bold text-[#43464B] dark:text-[#F4EFE6]">
                      Full-Stack Developer
                    </span>
                  </div>
                </div>

                {/* Row 2: EDUCATION */}
                <div className="flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#F2ECE0] dark:hover:bg-[#3E4045]/60 transition-colors">
                  <div className="p-2.5 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-[#43464B] dark:text-[#F4EFE6] shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-[#6D7178] dark:text-[#CFC6B8]">
                      EDUCATION
                    </span>
                    <span className="text-sm font-bold text-[#43464B] dark:text-[#F4EFE6]">
                      B.Tech, CSE Data Science
                    </span>
                    <span className="block text-xs text-[#6D7178] dark:text-[#CFC6B8]">
                      RKGIT · 2024–2028
                    </span>
                  </div>
                </div>

                {/* Row 3: BASED IN */}
                <div className="flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#F2ECE0] dark:hover:bg-[#3E4045]/60 transition-colors">
                  <div className="p-2.5 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-[#43464B] dark:text-[#F4EFE6] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1">
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-[#6D7178] dark:text-[#CFC6B8]">
                      LOCATION
                    </span>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#43464B] dark:text-[#F4EFE6]">
                        India 🇮🇳
                      </span>
                      {localTime && (
                        <div className="flex items-center gap-1 text-[11px] font-mono text-[#6D7178] dark:text-[#CFC6B8]">
                          <Clock size={11} className="text-[#43464B] dark:text-[#F4EFE6]" />
                          <span>{localTime}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Row 4: STATUS */}
                <div className="flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#F2ECE0] dark:hover:bg-[#3E4045]/60 transition-colors">
                  <div className="p-2.5 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] border border-[#DDD4C3] dark:border-[#4E5057] text-[#43464B] dark:text-[#F4EFE6] shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-[#6D7178] dark:text-[#CFC6B8]">
                      STATUS
                    </span>
                    <span className="text-sm font-bold text-[#43464B] dark:text-[#F4EFE6]">
                      Open to Opportunities
                    </span>
                    <span className="block text-xs text-[#6D7178] dark:text-[#CFC6B8]">
                      Internships, Roles &amp; Projects
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Micro Terminal line at bottom */}
            <div className="mt-6 pt-4 border-t border-[#E2D9C8] dark:border-[#47494F] relative z-10">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#63676E] dark:text-[#D3CBBF] bg-[#EFE8DA] dark:bg-[#2E3034] px-3 py-2 rounded-xl">
                <Terminal size={13} className="text-[#43464B] dark:text-[#F4EFE6] shrink-0" />
                <span className="truncate">git commit -m &quot;building the future&quot;</span>
              </div>
            </div>
          </motion.div>

          {/* 3. Numerical Stats & Impact Cards (4 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-4 rounded-3xl bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-xl border border-[#E0D7C6] dark:border-[#47494F] p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-all duration-300 transform-gpu flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] text-[#43464B] dark:text-[#F4EFE6]">
                  <Flame size={18} />
                </div>
                <h3 className="text-xs uppercase font-bold tracking-widest text-[#6D7178] dark:text-[#CFC6B8]">
                  METRICS &amp; IMPACT
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#F2ECE0] dark:bg-[#2F3135] border border-[#E0D7C6] dark:border-[#45474D] hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#43464B] dark:text-[#F4EFE6] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-[#43464B] dark:text-[#F4EFE6] mb-0.5">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-[#6D7178] dark:text-[#CFC6B8] leading-tight">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#6D7178] dark:text-[#CFC6B8] mt-6 pt-4 border-t border-[#E2D9C8] dark:border-[#47494F]">
              Driven by curiosity, consistent iteration, and practical execution.
            </p>
          </motion.div>

          {/* 4. Engineering Pillars & Highlights (4 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4 rounded-3xl bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-xl border border-[#E0D7C6] dark:border-[#47494F] p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-all duration-300 transform-gpu flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] text-[#43464B] dark:text-[#F4EFE6]">
                  <Layers size={18} />
                </div>
                <h3 className="text-xs uppercase font-bold tracking-widest text-[#6D7178] dark:text-[#CFC6B8]">
                  CORE PILLARS
                </h3>
              </div>

              <div className="space-y-3.5">
                {highlights.map((item, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-[#F2ECE0] dark:bg-[#2F3135] border border-[#E0D7C6] dark:border-[#45474D] hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className={`p-1.5 rounded-lg border ${item.color}`}>
                        <item.icon size={15} />
                      </div>
                      <h4 className="text-sm font-bold text-[#43464B] dark:text-[#F4EFE6]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#63676E] dark:text-[#D3CBBF] leading-relaxed pl-8">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 5. Interests & Focus Matrix (4 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-4 rounded-3xl bg-[#FBF8F1]/90 dark:bg-[#35373B]/90 backdrop-blur-xl border border-[#E0D7C6] dark:border-[#47494F] p-6 sm:p-8 shadow-xl dark:shadow-2xl relative overflow-hidden group hover:border-[#63676E] dark:hover:border-[#D3CBBF]/50 transition-all duration-300 transform-gpu flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] text-[#43464B] dark:text-[#F4EFE6]">
                  <Globe2 size={18} />
                </div>
                <h3 className="text-xs uppercase font-bold tracking-widest text-[#6D7178] dark:text-[#CFC6B8]">
                  AREAS OF FOCUS
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {interestTags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-[#EFE8DA] dark:bg-[#3E4045] text-[#4B4E54] dark:text-[#EAE2D4] text-xs font-semibold border border-[#DDD4C3] dark:border-[#4C4E54] hover:border-[#43464B] hover:text-[#2C2D30] dark:hover:border-[#F4EFE6] dark:hover:text-[#FAF6EE] transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2D9C8] dark:border-[#47494F] flex items-center justify-between text-xs text-[#6D7178] dark:text-[#CFC6B8]">
              <span>Always open to new tech</span>
              <Sparkles size={14} className="text-[#43464B] dark:text-[#F4EFE6]" />
            </div>
          </motion.div>

          {/* 6. Collaboration & Connect Banner (12 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-12 rounded-3xl bg-gradient-to-r from-[#EFE8DA] via-[#FBF8F1] to-[#EFE8DA] dark:from-[#35373B] dark:via-[#3B3D42] dark:to-[#35373B] backdrop-blur-xl border border-[#DDD4C3] dark:border-[#4E5057] p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group"
          >
            <div className="relative z-10 max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5DCCB] dark:bg-[#494B52] text-[#43464B] dark:text-[#F4EFE6] text-xs font-bold mb-2">
                <Sparkles size={13} />
                <span>LET&apos;S COLLABORATE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#43464B] dark:text-[#F4EFE6] mb-2">
                Have a project or opportunity in mind?
              </h3>
              <p className="text-sm text-[#63676E] dark:text-[#D8CFC2]">
                I am actively seeking software engineering internships, developer roles, and exciting freelance collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 relative z-10 w-full md:w-auto">
              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FBF8F1] dark:bg-[#3E4045] text-[#43464B] dark:text-[#F4EFE6] text-xs sm:text-sm font-bold border border-[#DDD4C3] dark:border-[#4E5057] shadow-md hover:border-[#63676E] hover:bg-[#F2ECE0] dark:hover:bg-[#47494F] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-[#43464B] dark:text-[#F4EFE6]" />
                    <span className="text-[#43464B] dark:text-[#F4EFE6]">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} className="text-[#63676E] dark:text-[#D3CBBF]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {/* Direct Mail Button */}
              <a
                href="https://mail.google.com/mail/?view=cm&to=uharsh328@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#4B4E54] hover:bg-[#383B40] text-[#F7F2E9] dark:bg-[#F4EFE6] dark:hover:bg-[#E4DAC7] dark:text-[#2C2D30] text-xs sm:text-sm font-bold shadow-lg shadow-[#43464B]/20 dark:shadow-black/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Mail size={16} />
                <span>Send a Message</span>
                <ExternalLink size={14} className="opacity-70" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
