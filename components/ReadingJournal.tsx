import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogPosts, type BlogPost } from "@/lib/blog-data";
import "./ReadingJournal.css";

export default function ReadingJournal({ posts = blogPosts.slice(0, 2), archive = false }: {
  posts?: BlogPost[];
  archive?: boolean;
}) {
  const Heading = archive ? "h1" : "h2";
  const Title = archive ? "h2" : "h3";
  return (
    <section id="blog" className="reading-journal" aria-labelledby="blog-title">
      <header>
        <Heading id="blog-title">{archive ? "Reading journal" : "Blog"}</Heading>
        {!archive && <Link href="/blog">All essays <ArrowUpRight size={16} /></Link>}
      </header>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link className="journal-entry" href={{ pathname: "/blog", query: { post: post.slug } }} scroll={false}>
              <span>{post.date}</span>
              <Title>{post.title}</Title>
              <span>{post.readTime}</span>
              <ArrowUpRight size={20} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
