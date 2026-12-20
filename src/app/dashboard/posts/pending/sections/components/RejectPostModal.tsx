"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2, X } from "lucide-react";
import { useRejectPost } from "@/hooks/queries/usePosts";
import type { PostItem } from "@/types/post.types";
import { cn } from "@/utils/cn";
import { createRejectionSchema } from "@/validation/post.validation";

interface RejectPostModalProps {
  post: PostItem | null;
  onClose: () => void;
}

export function RejectPostModal({ post, onClose }: RejectPostModalProps) {
  if (!post) return null;

  return <RejectPostModalContent key={post.id} post={post} onClose={onClose} />;
}

function RejectPostModalContent({
  post,
  onClose,
}: {
  post: PostItem;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const rejectMutation = useRejectPost();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const parsed = createRejectionSchema.safeParse({
      reasonForRejection: reason.trim(),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Rejection reason is required");
      return;
    }

    setError("");
    await rejectMutation.mutateAsync({ id: post.id, payload: parsed.data });
    onClose();
  };

  return (
    <div
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-d text-lg font-bold text-tx">Reject Post</h2>
              <p className="mt-0.5 line-clamp-1 text-xs text-mut">
                {post.title}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="font-mo text-xs text-mut">
                  Reason for Rejection *
                </label>
                <span className="font-mo text-[11px] text-mut">
                  {reason.length}/200
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={200}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value.slice(0, 200));
                  if (error) setError("");
                }}
                placeholder="Explain why this post is being rejected..."
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                  error ? "border-red-500" : "border-white/10 focus:border-cy",
                )}
              />
              {error ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">{error}</p>
              ) : null}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 px-4 py-2 font-mo text-xs font-medium text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={rejectMutation.isPending}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500/90 px-4 py-2 font-mo text-xs font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {rejectMutation.isPending ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : null}
                <span>Confirm Reject</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
