"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { PublicPostCard } from "@/components/shared/PublicPostCard";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { usePublishedPosts } from "@/hooks/queries/usePosts";

const POSTS_PER_PAGE = 6;

export function BlogPostsSection() {
  const { scrollTo } = useLenisScroll();
  const { data: posts = [], isLoading } = usePublishedPosts();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    scrollTo(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Blog."
        subtitle="Articles, tutorials, and stories from EWU Innovators."
      />

      {isLoading ? (
        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#06101a]"
            >
              <div className="h-[220px] w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="flex flex-1 flex-col gap-3 p-[22px]">
                <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-white/10" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-3.5 w-2/3 animate-pulse rounded bg-white/5" />
                </div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 animate-pulse rounded-full bg-white/10" />
                    <div className="h-3.5 w-24 animate-pulse rounded bg-white/10" />
                  </div>
                  <div className="h-3.5 w-16 animate-pulse rounded bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-20 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FileText size={22} />
          </div>
          <h2 className="font-d text-lg font-bold text-tx">
            No blog posts yet
          </h2>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Check back soon for new articles and tutorials.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
              <PublicPostCard key={post.id} post={post} />
            ))}
          </div>

          <PaginationBar
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={goToPage}
            className="mt-12"
          />
        </>
      )}
    </section>
  );
}
