"use client";

import Link from "next/link";
import { notifyToast } from "./ToastOutput";

const EMAIL = "uharsh328@gmail.com";
const DURATIONS = [15, 20, 45] as const;

export default function HireSection() {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      notifyToast("Email copied");
    } catch {
      window.prompt("Copy this address", EMAIL);
    }
  };

  return (
    <section id="contact" className="portfolio-section">
      <h2 className="mb-[30px] text-[clamp(32px,6vw,42px)] font-extrabold">
        Let&apos;s work together
      </h2>
      <p className="text-[18px] text-[var(--sub)]">
        Choose a call length to discuss your project or opportunity.
      </p>

      <div className="my-7 flex flex-wrap items-center justify-center gap-2.5">
        {DURATIONS.map((minutes) => (
          <a
            key={minutes}
            className="portfolio-btn ink"
            target="_blank"
            rel="noopener noreferrer"
            href={`https://mail.google.com/mail/?view=cm&to=${EMAIL}&su=${encodeURIComponent(
              `${minutes} minute project call`,
            )}&body=${encodeURIComponent(
              `Hi Harsh, could we schedule a ${minutes} minute call? My preferred time and time zone are `,
            )}`}
          >
            {minutes} min ↗
          </a>
        ))}
      </div>

      <p className="flex flex-wrap items-center justify-center gap-3 text-[18px] text-[var(--ink)]">
        <a
          id="email"
          href={`https://mail.google.com/mail/?view=cm&to=${EMAIL}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold hover:underline"
        >
          {EMAIL}
        </a>
        <button type="button" className="card-row-btn" onClick={handleCopy}>
          Copy email
        </button>
      </p>

      <div className="my-7 flex flex-wrap items-center justify-center gap-[21px] text-[15px] font-semibold">
        <a
          href="https://twitter.com/HarshUpadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform"
        >
          X ↗
        </a>
        <a
          href="https://www.linkedin.com/in/harshupadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://github.com/Harsh-Upadhyay005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:-translate-y-0.5 transition-transform"
        >
          GitHub ↗
        </a>
        <Link href="/blog" className="hover:-translate-y-0.5 transition-transform">
          Blog ↗
        </Link>
      </div>
    </section>
  );
}
