"use client";

import Image from "next/image";
import { FileText, X } from "lucide-react";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import type { PostItem, PostStatus } from "@/types/post.types";
import { cn } from "@/utils/cn";

const STATUS_BADGE: Record<PostStatus, string> = {
  PUBLISHED: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  PENDING: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  REJECTED: "border-red-500/35 bg-red-500/10 text-red-400",
};

interface PostPreviewModalProps {
  post: PostItem | null;
  onClose: () => void;
}

export function PostPreviewModal({ post, onClose }: PostPreviewModalProps) {
  if (!post) return null;

  return (
    <div
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#040a12] sm:h-64">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
              <FileText size={32} />
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-[#040a12]/80 text-tx backdrop-blur-md transition-colors hover:border-white/30 cursor-pointer"
          >
            <X size={16} />
          </button>

          <span
            className={cn(
              "absolute bottom-4 left-6 rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold backdrop-blur-md",
              STATUS_BADGE[post.status],
            )}
          >
            {post.status}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="font-d text-xl font-bold leading-snug text-tx sm:text-2xl">
            {post.title}
          </h2>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mo text-xs text-mut">
            {post.author?.name ? (
              <>
                <span className="text-tx/90">Author: {post.author.name}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              </>
            ) : null}
            <span>
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="mt-5">
            <MarkdownRenderer content={post.content} />
          </div>
        </div>
      </div>
    </div>
  );
}
