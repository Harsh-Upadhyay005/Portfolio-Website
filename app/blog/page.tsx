import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog & Engineering Articles | Harsh Upadhyay",
  description:
    "Technical articles and deep dives into WebRTC real-time systems, scalable multi-tenant architecture, 3D web animations, and production data science pipelines by Harsh Upadhyay.",
};

export default function BlogPage() {
  return <BlogClient />;
}
