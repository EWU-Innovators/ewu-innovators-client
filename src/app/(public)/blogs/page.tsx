import type { Metadata } from "next";
import { BlogPostsSection } from "@/app/(public)/blogs/sections/BlogPostsSection";

export const metadata: Metadata = {
  title: "Blog — EWU Innovators",
  description: "Articles, tutorials, and stories from EWU Innovators.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px]">
      <BlogPostsSection />
    </div>
  );
}
