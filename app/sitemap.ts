import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { origin, postPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/blog", "/music", ...blogPosts.map(post => postPath(post.slug))]
    .map(path => ({ url: origin + path }));
}
