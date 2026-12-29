"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";
import { featuredPosts } from "@/lib/featured-posts";
import { postPath } from "@/lib/seo";
import "./ReadingJournal.css";

export default function ReadingJournal({ posts = featuredPosts, archive = false }: {
  posts?: BlogPost[];
  archive?: boolean;
}) {
  const Heading = archive ? "h1" : "h2";
  const Title = archive ? "h2" : "h3";
  return (
    <section id="blog" className="reading-journal" aria-labelledby="blog-title">
      <Heading id="blog-title">{archive ? "Reading journal" : "Blog"}</Heading>
      <ul>
        {posts.map(post => (
            <li key={post.slug}>
              <Link className="journal-entry" href={postPath(post.slug)} scroll={false}
                onPointerMove={event => {
                  if (event.pointerType !== "mouse" || window.innerWidth < 768) return;
                  const link = event.currentTarget;
                  const rect = link.getBoundingClientRect();
                  const left = Math.min(event.clientX + 28, window.innerWidth - 280);
                  const top = Math.max(12, Math.min(event.clientY - 73, window.innerHeight - 158));
                  link.style.setProperty("--preview-x", (left - rect.left) + "px");
                  link.style.setProperty("--preview-y", (top - rect.top) + "px");
                }}>
                <Title>{post.title}</Title>
                <p>{post.subtitle}</p>
                <span className="journal-date">
                  <CalendarDays size={18} aria-hidden />{post.date}
                  <small>by Harsh Upadhyay</small>
                </span>
                <span className="journal-more">Read more <ArrowRight size={15} aria-hidden /></span>
                <span className="journal-preview" aria-hidden>
                  <Image src={post.coverImage} alt="" width={260} height={146} />
                </span>
              </Link>
            </li>
        ))}
      </ul>
      {!archive && <Link className="journal-all" href="/blog">Show all blogs <ArrowRight size={16} /></Link>}
    </section>
  );
}
