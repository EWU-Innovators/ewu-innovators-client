"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, FileText, Trash2 } from "lucide-react";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { PostPreviewModal } from "@/components/shared/PostPreviewModal";
import { useDeletePost, usePublishedPosts } from "@/hooks/queries/usePosts";
import type { PostItem, PostStatus } from "@/types/post.types";
import { cn } from "@/utils/cn";
import { stripMarkdown } from "@/utils/stripMarkdown";

const STATUS_BADGE: Record<PostStatus, string> = {
  PUBLISHED: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  PENDING: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  REJECTED: "border-red-500/35 bg-red-500/10 text-red-400",
};

export function AllPostsSection() {
  const { data: posts = [], isLoading } = usePublishedPosts();
  const deleteMutation = useDeletePost();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [previewPost, setPreviewPost] = useState<PostItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = posts.slice(
    (safePage - 1) * postsPerPage,
    safePage * postsPerPage,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading posts..."
            : `${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
            >
              <div className="h-44 w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="flex flex-1 flex-col p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-white/5" />
                <div className="mt-1.5 h-3.5 w-4/5 animate-pulse rounded bg-white/5" />
                <div className="mt-5 flex items-center justify-between pt-2">
                  <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
                  <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FileText size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">No posts found</h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            There are no posts in the system yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginatedPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {post.coverImage ? (
                  <>
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050d16]/80 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                    <FileText size={28} />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-d text-lg font-bold text-tx">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#9cb3cb]">
                  {stripMarkdown(post.content)}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <div className="min-w-0">
                    {post.author?.name ? (
                      <p className="truncate font-mo text-[11px] font-medium text-tx">
                        Author: {post.author.name}
                      </p>
                    ) : null}
                    <span className="font-mo text-[11px] text-mut">
                      {new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewPost(post)}
                      aria-label={`Preview ${post.title}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      <Eye size={13} />
                    </button>
                    {confirmDeleteId === post.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteMutation.mutate(post.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={deleteMutation.isPending}
                          className="rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(post.id)}
                        aria-label={`Delete ${post.title}`}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isLoading && posts.length > 0 ? (
        <PaginationBar
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      ) : null}

      <PostPreviewModal
        post={previewPost}
        onClose={() => setPreviewPost(null)}
      />
    </div>
  );
}
