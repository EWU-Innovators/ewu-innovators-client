import type { Metadata } from "next";
import { BlogPostsSection } from "@/app/(public)/blogs/sections/BlogPostsSection";

export const metadata: Metadata = {
  title: "Blog — EWU Innovators",
  description: "Articles, tutorials, and stories from EWU Innovators.",
};

export default function BlogPage() {
  return <BlogPostsSection />;
}
