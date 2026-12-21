"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { PublicPostCard } from "@/components/shared/PublicPostCard";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { usePublishedPosts } from "@/hooks/queries/usePosts";
import { cn } from "@/utils/cn";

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
              className="h-[360px] animate-pulse rounded-[20px] border border-white/8 bg-[#06101a]"
            />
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

          {totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="mt-12 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="Previous page"
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/10 bg-[#06101a] px-3 font-mo text-xs text-tx transition-colors hover:border-cy hover:text-cy disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={14} />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-current={page === safePage ? "page" : undefined}
                      className={cn(
                        "grid h-9 w-9 place-items-center rounded-xl border font-mo text-xs font-medium transition-colors cursor-pointer",
                        page === safePage
                          ? "border-cy/60 bg-cy/15 text-cy"
                          : "border-white/10 bg-[#06101a] text-mut hover:border-white/25 hover:text-tx",
                      )}
                    >
                      {page}
                    </button>
                  ),
                )}
              </div>

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                aria-label="Next page"
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/10 bg-[#06101a] px-3 font-mo text-xs text-tx transition-colors hover:border-cy hover:text-cy disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </nav>
          ) : null}
        </>
      )}
    </section>
  );
}
