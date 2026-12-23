"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, Eye, FileText, Pencil, Plus, Trash2, X } from "lucide-react";
import { PostFormModal } from "@/app/dashboard/my-posts/sections/components/PostFormModal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { PostPreviewModal } from "@/components/shared/PostPreviewModal";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import { useDeletePost, useMyPosts } from "@/hooks/queries/usePosts";
import type { PostItem, PostStatus } from "@/types/post.types";
import { cn } from "@/utils/cn";
import { stripMarkdown } from "@/utils/stripMarkdown";

const STATUS_BADGE: Record<PostStatus, string> = {
  PUBLISHED: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  PENDING: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  REJECTED: "border-red-500/35 bg-red-500/10 text-red-400",
};

export function MyPostsSection() {
  const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();
  const { data: posts = [], isLoading: isPostsLoading } = useMyPosts();
  const deleteMutation = useDeletePost();

  const isLoading = isUserLoading || isPostsLoading;

  const isAdmin =
    currentUser?.role?.name === "SUPER_ADMIN" ||
    currentUser?.role?.name === "ADMIN";

  const [activeTab, setActiveTab] = useState<PostStatus>("PUBLISHED");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<PostItem | null>(null);
  const [rejectionViewPost, setRejectionViewPost] = useState<PostItem | null>(
    null,
  );
  const [previewPost, setPreviewPost] = useState<PostItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredPosts = isAdmin
    ? posts.filter((post) => post.status === "PUBLISHED")
    : posts.filter((post) => post.status === activeTab);

  const postsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * postsPerPage,
    safePage * postsPerPage,
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setModalOpen(true);
  };

  const openEditModal = (post: PostItem) => {
    setEditingPost(post);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {isUserLoading || !currentUser ? (
          <div className="h-8 w-44 animate-pulse rounded-xl bg-white/10" />
        ) : isAdmin ? (
          <p className="font-mo text-xs text-mut">
            {isLoading
              ? "Loading posts..."
              : `${filteredPosts.length} ${filteredPosts.length === 1 ? "post" : "posts"}`}
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {(["PUBLISHED", "PENDING", "REJECTED"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={cn(
                  "rounded-xl border px-3 py-1.5 font-mo text-xs transition-colors cursor-pointer",
                  activeTab === tab
                    ? "border-cy/50 bg-cy/10 text-cy"
                    : "border-white/10 bg-white/5 text-mut hover:text-tx",
                )}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
        >
          <Plus size={15} />
          <span>New Post</span>
        </button>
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
                  <div className="h-5 w-20 animate-pulse rounded-full bg-white/10" />
                  <div className="flex gap-1.5">
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <FileText size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">No posts found</h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Write a post to share tutorials, event recaps, or technical insights
            with the community.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
          >
            <Plus size={15} />
            <span>Write Your First Post</span>
          </button>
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

                <span
                  className={cn(
                    "absolute top-3 right-3 rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold backdrop-blur-md",
                    STATUS_BADGE[post.status],
                  )}
                >
                  {post.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-d text-lg font-bold text-tx">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#9cb3cb]">
                  {stripMarkdown(post.content)}
                </p>

                {post.status === "REJECTED" && post.reasonForRejection ? (
                  <button
                    type="button"
                    onClick={() => setRejectionViewPost(post)}
                    className="mt-3 inline-flex w-fit items-center gap-1.5 font-mo text-[11px] font-medium text-red-400 hover:underline cursor-pointer"
                  >
                    <AlertCircle size={12} />
                    <span>View rejection reason</span>
                  </button>
                ) : null}

                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  <span className="font-mo text-[11px] text-mut">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>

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
                      onClick={() => openEditModal(post)}
                      aria-label={`Edit ${post.title}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      <Pencil size={13} />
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

      {!isLoading && filteredPosts.length > 0 ? (
        <PaginationBar
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      ) : null}

      <PostFormModal
        open={modalOpen}
        post={editingPost}
        onClose={() => setModalOpen(false)}
      />

      <PostPreviewModal
        post={previewPost}
        onClose={() => setPreviewPost(null)}
      />

      {rejectionViewPost ? (
        <div
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setRejectionViewPost(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-400">
                  <AlertCircle size={18} />
                  <h3 className="font-d text-lg font-bold text-tx">
                    Rejection Reason
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRejectionViewPost(null)}
                  aria-label="Close modal"
                  className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#040a12] p-4 text-sm leading-relaxed text-tx">
                {rejectionViewPost.reasonForRejection}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
