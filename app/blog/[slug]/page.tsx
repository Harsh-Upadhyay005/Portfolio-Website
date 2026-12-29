import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog-data";
import { author, origin, pageMetadata, postPath } from "@/lib/seo";
import BlogClient from "../BlogClient";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  return blogPosts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const post = await getPost(props);
  return pageMetadata(postPath(post.slug), post.title + " | " + author, post.excerpt, post.coverImage);
}

export default async function EssayPage(props: Props) {
  const post = await getPost(props);
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    mainEntityOfPage: origin + postPath(post.slug),
    image: origin + post.coverImage,
    author: { "@type": "Person", "@id": origin + "/#person", name: author, url: origin },
  };
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <BlogClient slug={post.slug} />
    </>
  );
}
