import type { Metadata } from "next";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { BlogPostsSection } from "@/app/(public)/blogs/sections/BlogPostsSection";

export const metadata: Metadata = {
  title: "Blog — EWU Innovators",
  description: "Articles, tutorials, and stories from EWU Innovators.",
};

export default function BlogPage() {
  return (
    <section className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Blog."
        subtitle="Articles, tutorials, and stories from EWU Innovators."
      />
      <BlogPostsSection />
    </section>
  );
}
