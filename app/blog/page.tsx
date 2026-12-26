import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Reading Journal | Harsh Upadhyay",
  description:
    "Personal essays on attention, learning and building software with AI.",
};

export default async function BlogPage({ searchParams }: {
  searchParams: Promise<{ post?: string }>;
}) {
  const { post } = await searchParams;
  return <BlogClient key={post} slug={post} />;
}
