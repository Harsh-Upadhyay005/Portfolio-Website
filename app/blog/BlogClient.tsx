"use client";

import PostDiscussion from "./PostDiscussion";
import ReadingJournal from "@/components/ReadingJournal";
import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,

  X,
  Clock,
} from "lucide-react";
import { blogPosts } from "@/lib/blog-data";
import ThemeToggleButton from "@/components/ThemeToggleButton";

export default function BlogClient({ slug }: { slug?: string }) {
  const activePost = blogPosts.find(post => post.slug === slug);
  const router = useRouter();
  const closePost = useCallback(() => router.replace("/blog"), [router]);

  useEffect(() => {
    if (!activePost) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closePost();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePost, closePost]);

  return (
    <div className="min-h-screen bg-[var(--bg)] dark:bg-[#2C2D30] text-[#43464B] dark:text-[#F4EFE6] transition-colors">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#F5F0E6]/85 dark:bg-[#2C2D30]/85 backdrop-blur-xl border-b border-[#DED5C5] dark:border-[#43454B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#63676E] dark:text-[#D3CBBF] hover:text-[#3D4045] dark:hover:text-[#F4EFE6] transition-colors group"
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
              <span className="font-semibold text-sm hidden sm:inline text-[#4B4E54] dark:text-[#F4EFE6]">
                Harsh Upadhyay
              </span>
            </Link>

            <ThemeToggleButton className="p-2 rounded-xl bg-[#FBF8F1] dark:bg-[#3A3C41] border border-[#DDD4C3] dark:border-[#4E5057] hover:bg-[#EFE8DA] dark:hover:bg-[#46484E] transition-colors cursor-pointer flex items-center justify-center" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-5 py-12 sm:py-16">
        {!activePost && <ReadingJournal posts={blogPosts} archive />}
      </main>

      {/* Reader Modal */}
      <AnimatePresence initial={false}>
        {activePost && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={closePost}
          >
            <motion.div role="dialog" aria-modal="true" aria-label={activePost.title}
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92vh] bg-[#F5F0E6] dark:bg-[#2C2D30] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#DED5C5] dark:border-[#47494F] overflow-y-auto flex flex-col"
            >
              <div className="sticky top-0 z-20 bg-[#F5F0E6]/95 dark:bg-[#2C2D30]/95 backdrop-blur-md px-6 py-4 border-b border-[#DED5C5] dark:border-[#45474D] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded-md font-medium bg-[#EAE3D5] dark:bg-[#3E4045] text-[#4B4E54] dark:text-[#F4EFE6]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-xs text-[#6D7178] dark:text-[#CFC6B8] ml-2">
                    {activePost.date} • {activePost.readTime}
                  </span>
                </div>

                <button
                  onClick={closePost}
                  className="p-1.5 rounded-full hover:bg-[#EAE3D5] dark:hover:bg-[#3E4045] text-[#565A61] dark:text-[#E5DDD0] transition-colors cursor-pointer"
                  autoFocus aria-label="Close essay"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full shrink-0 h-44 sm:h-56 bg-[#EFE8DA] dark:bg-[#252629] p-4 border-b border-[#DED5C5] dark:border-[#45474D] flex items-center justify-center">
                <Image
                  src={activePost.coverImage}
                  alt={activePost.title}
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>

              <div className="p-6 sm:p-10 max-w-2xl mx-auto space-y-5 text-[#4B4E54] dark:text-[#EBE3D4]">
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#43464B] dark:text-[#F4EFE6] leading-tight">
                  {activePost.title}
                </h1>

                <p className="text-[#63676E] dark:text-[#D3CBBF] text-base sm:text-lg font-medium italic border-l-3 border-[#63676E] dark:border-[#CFC6B8] pl-4 py-1">
                  {activePost.subtitle}
                </p>

                <div className="pt-4 space-y-4 text-base sm:text-lg font-serif leading-relaxed text-[#565A61] dark:text-[#E2D9C9] font-normal">
                  {activePost.content.map((block, idx) => {
                    if (block.startsWith("### ")) {
                      return (
                        <h2
                          key={idx}
                          className="font-serif sm:font-sans text-lg sm:text-xl font-bold text-[#43464B] dark:text-[#F4EFE6] pt-3 pb-1"
                        >
                          {block.replace("### ", "")}
                        </h2>
                      );
                    }

                    const lines = block.split("\n");
                    if (lines.length > 1 && lines[0].startsWith("• ")) {
                      return (
                        <ul key={idx} className="space-y-1.5 pl-2 list-none">
                          {lines.map((line, lIdx) => (
                            <li
                              key={lIdx}
                              className="text-[#565A61] dark:text-[#E2D9C9] flex items-start gap-2"
                            >
                              <span className="text-[#63676E] dark:text-[#CFC6B8] mt-1.5">•</span>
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

                <PostDiscussion key={activePost.slug} slug={activePost.slug} />

                <div className="pt-8 mt-8 border-t border-[#DED5C5] dark:border-[#45474D] flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D7178] dark:text-[#CFC6B8]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Finished reading</span>
                  </div>

                  <button
                    onClick={closePost}
                    className="px-5 py-2 rounded-full bg-[#4B4E54] dark:bg-[#F4EFE6] text-[#F7F2E9] dark:text-[#2C2D30] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Close essay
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
