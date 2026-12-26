"use client";

import Link from "next/link";
import { blogPosts } from "@/lib/blog-data";

export default function Hackathons() {
  return (
    <section id="experience" className="portfolio-section">
      <h2 className="mb-[30px] text-[clamp(32px,6vw,42px)] font-extrabold">
        Experience &amp; milestones
      </h2>

      <details className="portfolio-details" open>
        <summary>
          India Innovates Hackathon <small>March 2026</small>
        </summary>
        <p>
          Engineered BharatSetu, a multi-tenant political CRM for government offices so citizen complaints are received, assigned, escalated and resolved with full accountability.
        </p>
      </details>

      <details className="portfolio-details">
        <summary>
          B.Tech CSE (Data Science) · RKGIT <small>2024 – 2028</small>
        </summary>
        <p>
          Pursuing Computer Science and Engineering in Data Science at Raj Kumar Goel Institute of Technology, Ghaziabad, alongside{" "}
          <a
            href="/certificates/Coursera%201NCRBJK437M7%20Certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[var(--ink)]"
          >
            Python for AI (Coursera)
          </a>{" "}
          and{" "}
          <a
            href="/certificates/DSA%20Certificate-sigma-50-672b17223c33c36b830d9022.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[var(--ink)]"
          >
            DSA &amp; Web Dev certifications
          </a>
          .
        </p>
      </details>

      <details className="portfolio-details">
        <summary>
          Independent Full-Stack Developer <small>2024 – Present</small>
        </summary>
        <p>
          I design and build full-stack web applications from database schemas and WebRTC/REST backends to responsive user interfaces using TypeScript, Next.js, Node.js and Python.
        </p>
      </details>

      <details className="portfolio-details">
        <summary>
          Technical Writing &amp; Blogs <small>{blogPosts.length} published essays</small>
        </summary>
        <div className="details-body space-y-2">
          {blogPosts.map((post) => (
            <div key={post.id} className="flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="text-[var(--ink)]">{post.title}</strong> ({post.readTime})
              </span>
              <Link href="/blog" className="text-xs font-bold underline text-[var(--ink)]">
                Read on Blog ↗
              </Link>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}
