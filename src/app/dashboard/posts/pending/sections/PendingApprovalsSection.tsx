"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Clock, Eye, FileText, X } from "lucide-react";
import { RejectPostModal } from "@/app/dashboard/posts/pending/sections/components/RejectPostModal";
import { PostPreviewModal } from "@/components/shared/PostPreviewModal";
import { useAllPosts, useApprovePost } from "@/hooks/queries/usePosts";
import type { PostItem } from "@/types/post.types";
import { stripMarkdown } from "@/utils/stripMarkdown";

export function PendingApprovalsSection() {
  const { data: allPosts = [], isLoading } = useAllPosts();
  const approveMutation = useApprovePost();
  const [rejectingPost, setRejectingPost] = useState<PostItem | null>(null);
  const [previewPost, setPreviewPost] = useState<PostItem | null>(null);

  const pendingPosts = allPosts.filter((post) => post.status === "PENDING");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading pending posts..."
            : `${pendingPosts.length} pending ${pendingPosts.length === 1 ? "post" : "posts"}`}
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
                <div className="mt-5 flex items-center justify-end gap-2 pt-4">
                  <div className="h-8 w-20 animate-pulse rounded-xl bg-white/10" />
                  <div className="h-8 w-20 animate-pulse rounded-xl bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : pendingPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Clock size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No pending approvals
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            All submitted member posts have been reviewed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pendingPosts.map((post) => (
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
                <span className="absolute top-3 right-3 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mo text-[10px] font-semibold text-amber-300 backdrop-blur-md">
                  PENDING
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-d text-lg font-bold text-tx">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-sm text-[#9cb3cb]">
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
                    <button
                      type="button"
                      onClick={() => setRejectingPost(post)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-1.5 font-mo text-xs font-medium text-red-300 transition-colors hover:border-red-500/60 hover:bg-red-500/20 cursor-pointer"
                    >
                      <X size={13} />
                      <span>Reject</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => approveMutation.mutate(post.id)}
                      disabled={approveMutation.isPending}
                      className="inline-flex items-center gap-1 rounded-xl bg-cy px-3 py-1.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      <Check size={13} />
                      <span>Approve</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <RejectPostModal
        post={rejectingPost}
        onClose={() => setRejectingPost(null)}
      />

      <PostPreviewModal
        post={previewPost}
        onClose={() => setPreviewPost(null)}
      />
    </div>
  );
}
