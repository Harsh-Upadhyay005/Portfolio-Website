"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { blogPosts, type BlogPost } from "@/lib/blog-data";

export default function Blog() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const tags = ["All", "AI", "Personal"];

  const filteredPosts = blogPosts.filter((post) =>
    selectedTag === "All" ? true : post.tags.includes(selectedTag),
  );

  return (
    <section id="blog" className="shell pt-4">
      <div className="rounded-[2.25rem] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight text-[var(--ink)]">
              Writing
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[var(--soft)]">
              Notes on engineering, AI and building things.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-2xl bg-[var(--field)] p-1">
              {tags.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--card)] text-[var(--ink)] shadow-xs"
                        : "text-[var(--soft)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <Link href="/blog" className="btn btn-field out h-9 px-3.5 text-xs sm:text-sm">
              All posts
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <ul className="mt-6 flex flex-col gap-4">
          {filteredPosts.map((post, idx) => (
            <li
              key={post.id}
              className={`flex flex-wrap items-center gap-4 ${
                idx > 0 ? "pt-4 border-t border-[var(--line)]" : ""
              }`}
            >
              <div className="relative size-14 sm:size-16 overflow-hidden rounded-[24%] bg-[var(--field)] border border-[var(--line)] shrink-0">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="text-left text-base sm:text-lg font-extrabold leading-snug text-[var(--ink)] hover:text-[var(--soft)] transition-colors cursor-pointer"
                  >
                    {post.title}
                  </button>
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-[var(--field)] px-2 py-0.5 text-[11px] font-bold text-[var(--soft)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--soft)] line-clamp-1">
                  {post.date} · {post.readTime} · {post.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="btn btn-field out h-10 text-xs sm:text-sm max-sm:w-full"
              >
                Read
                <ArrowUpRight size={14} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setActivePost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92vh] bg-[var(--card)] rounded-[2rem] shadow-2xl border border-[var(--line)] overflow-y-auto flex flex-col"
          >
            <div className="sticky top-0 z-20 bg-[var(--card)]/95 backdrop-blur-md px-6 py-4 border-b border-[var(--line)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activePost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 rounded-lg font-bold bg-[var(--field)] text-[var(--ink)]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="text-xs text-[var(--soft)] ml-2">
                  {activePost.date} • {activePost.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="grid size-8 place-items-center rounded-full bg-[var(--field)] hover:bg-[var(--field-hover)] text-[var(--ink)] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full h-60 sm:h-76 bg-[var(--field)] p-4 border-b border-[var(--line)] flex items-center justify-center">
              <Image
                src={activePost.coverImage}
                alt={activePost.title}
                fill
                className="object-contain p-4"
                priority
              />
            </div>

            <div className="p-6 sm:p-10 max-w-2xl mx-auto space-y-5 text-[var(--ink)]">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {activePost.title}
              </h3>

              <p className="text-[var(--soft)] text-base sm:text-lg font-medium italic border-l-3 border-[var(--ink)] pl-4 py-1">
                {activePost.subtitle}
              </p>

              <div className="pt-2 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--soft)]">
                {activePost.content.map((block, idx) => {
                  if (block.startsWith("### ")) {
                    return (
                      <h4
                        key={idx}
                        className="text-lg sm:text-xl font-extrabold text-[var(--ink)] pt-3 pb-1"
                      >
                        {block.replace("### ", "")}
                      </h4>
                    );
                  }

                  const lines = block.split("\n");
                  if (lines.length > 1 && lines[0].startsWith("• ")) {
                    return (
                      <ul key={idx} className="space-y-1.5 pl-2 list-none">
                        {lines.map((line, lIdx) => (
                          <li key={lIdx} className="flex items-start gap-2">
                            <span className="text-[var(--ink)] mt-0.5 font-bold">•</span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: line
                                  .replace("• ", "")
                                  .replace(/\*\*(.*?)\*\*/g, "<strong style='color:var(--ink)'>$1</strong>"),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return (
                    <p
                      key={idx}
                      className="leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: block
                          .replace(/\*\*(.*?)\*\*/g, "<strong style='color:var(--ink)'>$1</strong>")
                          .replace(/\*(.*?)\*/g, "<em>$1</em>"),
                      }}
                    />
                  );
                })}
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--line)] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-[var(--soft)] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Finished reading</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="btn btn-ink h-10 px-5 text-xs font-bold"
                >
                  Close story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
