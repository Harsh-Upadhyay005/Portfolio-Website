import type { Metadata } from "next";

export const origin = "https://www.harshupadhyay.live";
export const author = "Harsh Upadhyay";
export const postPath = (slug: string) => "/blog/" + encodeURIComponent(slug);

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  cover?: string,
): Metadata {
  const images = [{ url: cover ?? "/frontface.png", alt: cover ? title : author }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: cover ? "article" : "website",
      siteName: author,
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: cover ? "summary_large_image" : "summary", title, description, images },
  };
}
