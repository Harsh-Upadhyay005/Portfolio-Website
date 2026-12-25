import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { blogPosts, type BlogPost } from "@/lib/blog-data";
import "./ReadingJournal.css";

const notes: Record<string, { cover: string; note: string }> = {
  "be-an-octopus-in-ai-era": {
    cover: "The Octopus Mind",
    note: "I can ask AI to build a sign-up form. To learn why people leave halfway through it, I need to watch someone use it.",
  },
  "how-to-rewire-your-brain": {
    cover: "The Wandering Mind",
    note: "When I lose my keys, I try to remember what I was doing when I put them down. Was I already looking at my phone?",
  },
};

export default function ReadingJournal({ posts = blogPosts.slice(0, 2), archive = false }: {
  posts?: BlogPost[];
  archive?: boolean;
}) {
  const Heading = archive ? "h1" : "h2";
  const Title = archive ? "h2" : "h3";
  return (
    <section id="blog" className="reading-journal" aria-labelledby="blog-title">
      <header>
        <div>
          <small><Bookmark size={14} fill="currentColor" /> Harsh’s reading journal</small>
          <Heading id="blog-title">Notes in the margins</Heading>
        </div>
        {!archive && <Link href="/blog">All essays <ArrowUpRight size={16} /></Link>}
      </header>
      <p>I like to close the book and ask myself, “How would I explain this to a friend?”</p>
      <div className="journal-entries">
        {posts.map(post => {
          const entry = notes[post.slug];
          const number = String(blogPosts.indexOf(post) + 1).padStart(2, "0");
          return (
            <Link key={post.id} className="journal-entry" href={{ pathname: "/blog", query: { post: post.slug } }} scroll={false}>
              <div className="journal-art" aria-hidden>
                <div className="journal-volume">
                  <small>Essay № {number}</small>
                  <strong>{entry?.cover ?? post.title}</strong>
                  <Image src={post.coverImage} alt="" width={360} height={230} sizes="180px" />
                  <small>Harsh Upadhyay</small>
                </div>
              </div>
              <div className="journal-text">
                <small>{post.date} · {post.readTime}</small>
                <Title>{post.title}</Title>
                <p>{entry?.note ?? post.excerpt}</p>
                <span>Read essay <ArrowUpRight size={16}/></span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
