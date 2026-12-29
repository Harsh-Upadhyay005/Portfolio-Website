import { notFound, permanentRedirect } from "next/navigation";
import { blogPosts } from "@/lib/blog-data";
import { pageMetadata, postPath } from "@/lib/seo";
import BlogClient from "./BlogClient";

export const metadata = pageMetadata(
  "/blog",
  "Reading Journal | Harsh Upadhyay",
  "Read Harsh Upadhyay’s essays on interface design, college life, learning and building software with AI.",
);

export default async function BlogPage({ searchParams }: {
  searchParams: Promise<{ post?: string | string[] }>;
}) {
  const { post } = await searchParams;
  if (post !== undefined) {
    const essay = blogPosts.find(entry => entry.slug === post);
    if (!essay) notFound();
    permanentRedirect(postPath(essay.slug));
  }
  return <BlogClient />;
}
