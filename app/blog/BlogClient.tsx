"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  ArrowRight,
  X,
  Clock,
} from "lucide-react";
import { blogPosts, BlogPost } from "@/lib/blog-data";
import ThemeToggleButton from "@/components/ThemeToggleButton";

export default function BlogClient() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const tags = ["All", "AI", "Personal"];

  const getTagCount = (tag: string) => {
    if (tag === "All") return blogPosts.length;
    return blogPosts.filter((post) => post.tags.includes(tag)).length;
  };

  const filteredPosts = blogPosts.filter((post) => {
    if (selectedTag === "All") return true;
    return post.tags.includes(selectedTag);
  });

  return (
    <div className="min-h-screen bg-[#faf9f6] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#faf9f6]/80 dark:bg-zinc-950/60 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 group cursor-pointer"
            >
              <Image
                src="/logo.svg"
                alt="Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold text-sm hidden sm:inline text-zinc-800 dark:text-zinc-200">
                Harsh Upadhyay
              </span>
            </Link>

            <ThemeToggleButton className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer flex items-center justify-center" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Blogs
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base mt-2 font-normal">
            Because I like to write.
          </p>

          <div className="flex items-center gap-2.5 mt-6">
            {tags.map((tag) => {
              const isActive = selectedTag === tag;
              const count = getTagCount(tag);
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                    : "bg-white/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white border border-zinc-200/90 dark:border-zinc-800"
                    }`}
                >
                  <span>{tag}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.2 rounded-full font-semibold ${isActive
                      ? "bg-zinc-800 text-zinc-200 dark:bg-zinc-200 dark:text-zinc-800"
                      : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Posts */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm border border-dashed border-zinc-300/90 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-200 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
                <div className="relative w-full sm:w-[280px] md:w-[320px] shrink-0 h-[180px] sm:h-[190px] rounded-xl overflow-hidden bg-[#f5f4ef] dark:bg-zinc-950/60 border border-zinc-200/60 dark:border-zinc-800/80 flex items-center justify-center p-2">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-contain p-1 group-hover:scale-[1.02] transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, 320px"
                    priority
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between w-full h-full">
                  <div>
                    <h2
                      onClick={() => setActivePost(post)}
                      className="font-serif sm:font-sans text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 leading-snug cursor-pointer group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors"
                    >
                      {post.title}
                    </h2>

                    <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-2.5 mb-4 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {post.subtitle}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
                      {post.tags.map((tag) => {
                        const isAI = tag === "AI";
                        return (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 rounded-md font-medium text-[11px] border ${isAI
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200/70 dark:border-rose-900/50"
                              : "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-200/70 dark:border-purple-900/50"
                              }`}
                          >
                            {tag}
                          </span>
                        );
                      })}

                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-xs ml-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.date}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 transition-all cursor-pointer"
                    >
                      <span>Read Now</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92vh] bg-[#faf9f6] dark:bg-zinc-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-y-auto flex flex-col"
            >
              <div className="sticky top-0 z-20 bg-[#faf9f6]/95 dark:bg-zinc-900/95 backdrop-blur-md px-6 py-4 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-md font-medium bg-zinc-200/70 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 ml-2">
                    {activePost.date} • {activePost.readTime}
                  </span>
                </div>

                <button
                  onClick={() => setActivePost(null)}
                  className="p-1.5 rounded-full hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full h-64 sm:h-80 bg-[#f5f4ef] dark:bg-zinc-950 p-4 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center">
                <Image
                  src={activePost.coverImage}
                  alt={activePost.title}
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>

              <div className="p-6 sm:p-10 max-w-2xl mx-auto space-y-5 text-zinc-800 dark:text-zinc-200">
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
                  {activePost.title}
                </h1>

                <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg font-medium italic border-l-3 border-orange-500 pl-4 py-1">
                  {activePost.subtitle}
                </p>

                <div className="pt-4 space-y-4 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300 font-normal">
                  {activePost.content.map((block, idx) => {
                    if (block.startsWith("### ")) {
                      return (
                        <h3
                          key={idx}
                          className="font-serif sm:font-sans text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100 pt-3 pb-1"
                        >
                          {block.replace("### ", "")}
                        </h3>
                      );
                    }

                    const lines = block.split("\n");
                    if (lines.length > 1 && lines[0].startsWith("• ")) {
                      return (
                        <ul key={idx} className="space-y-1.5 pl-2 list-none">
                          {lines.map((line, lIdx) => (
                            <li
                              key={lIdx}
                              className="text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
                            >
                              <span className="text-orange-500 mt-1.5">•</span>
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: line
                                    .replace("• ", "")
                                    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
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
                            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                            .replace(/\*(.*?)\*/g, "<em>$1</em>"),
                        }}
                      />
                    );
                  })}
                </div>

                <div className="pt-8 mt-8 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Finished reading</span>
                  </div>

                  <button
                    onClick={() => setActivePost(null)}
                    className="px-5 py-2 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Close Story
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
