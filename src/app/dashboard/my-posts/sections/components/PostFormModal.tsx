"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2, X } from "lucide-react";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
import {
  useCreatePost,
  useUpdatePost,
  useUploadPostImage,
} from "@/hooks/queries/usePosts";
import type { PostItem } from "@/types/post.types";
import { cn } from "@/utils/cn";
import {
  createPostSchema,
  updatePostSchema,
} from "@/validation/post.validation";

interface PostFormModalProps {
  open: boolean;
  post: PostItem | null;
  onClose: () => void;
}

interface PostFormState {
  title: string;
  content: string;
  coverImage: string;
}

function toInitialState(post: PostItem | null): PostFormState {
  if (!post) {
    return {
      title: "",
      content: "",
      coverImage: "",
    };
  }

  return {
    title: post.title,
    content: post.content,
    coverImage: post.coverImage ?? "",
  };
}

export function PostFormModal({ open, post, onClose }: PostFormModalProps) {
  if (!open) return null;

  return (
    <PostFormModalContent
      key={post?.id ?? "new"}
      post={post}
      onClose={onClose}
    />
  );
}

function PostFormModalContent({
  post,
  onClose,
}: {
  post: PostItem | null;
  onClose: () => void;
}) {
  const isEditing = Boolean(post);
  const [form, setForm] = useState<PostFormState>(() => toInitialState(post));
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreatePost();
  const updateMutation = useUpdatePost();
  const uploadImageMutation = useUploadPostImage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    uploadImageMutation.isPending;

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleCoverFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    const previewUrl = URL.createObjectURL(file);
    setPendingCoverFile(file);
    setLocalPreviewUrl(previewUrl);
    setForm((prev) => ({ ...prev, coverImage: previewUrl }));
    clearFieldError("coverImage");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const validationCoverImage = pendingCoverFile
      ? "https://placeholder.local/upload.png"
      : form.coverImage || undefined;

    const basePayload = {
      title: form.title,
      content: form.content,
      coverImage: validationCoverImage,
    };

    if (isEditing && post) {
      const parsed = updatePostSchema.safeParse(basePayload);
      if (!parsed.success) {
        const nextErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path.join(".");
          if (key && !nextErrors[key]) nextErrors[key] = issue.message;
        }
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      const uploadedCoverUrl = pendingCoverFile
        ? await uploadImageMutation.mutateAsync(pendingCoverFile)
        : parsed.data.coverImage;
      await updateMutation.mutateAsync({
        id: post.id,
        payload: { ...parsed.data, coverImage: uploadedCoverUrl },
      });
      onClose();
      return;
    }

    const parsed = createPostSchema.safeParse(basePayload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const uploadedCoverUrl = pendingCoverFile
      ? await uploadImageMutation.mutateAsync(pendingCoverFile)
      : parsed.data.coverImage;
    await createMutation.mutateAsync({
      ...parsed.data,
      coverImage: uploadedCoverUrl,
    });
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
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-d text-xl font-bold text-tx">
                {isEditing ? "Edit Post" : "Write New Post"}
              </h2>
              <p className="mt-0.5 text-xs text-mut">
                {isEditing
                  ? "Update your post title, content, or cover image."
                  : "Submit a post for review and publication."}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Post Title *
              </label>
              <input
                type="text"
                maxLength={150}
                value={form.title}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, title: e.target.value }));
                  clearFieldError("title");
                }}
                placeholder="e.g. How We Built EWU Innovators Portal"
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                  errors.title
                    ? "border-red-500"
                    : "border-white/10 focus:border-cy",
                )}
              />
              {errors.title ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.title}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Cover Image
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverFileChange}
                className="hidden"
              />
              {form.coverImage ? (
                <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#040a12]">
                  <Image
                    src={form.coverImage}
                    alt="Post cover preview"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover"
                  />
                  {uploadImageMutation.isPending ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs">
                      <Loader2 size={20} className="animate-spin text-cy" />
                    </div>
                  ) : null}
                  <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadImageMutation.isPending}
                      className="rounded-lg border border-white/15 bg-[#040a12]/85 px-2.5 py-1 font-mo text-[11px] text-tx backdrop-blur-md transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (localPreviewUrl)
                          URL.revokeObjectURL(localPreviewUrl);
                        setLocalPreviewUrl(null);
                        setPendingCoverFile(null);
                        setForm((prev) => ({ ...prev, coverImage: "" }));
                      }}
                      disabled={uploadImageMutation.isPending}
                      aria-label="Remove cover image"
                      className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-[#040a12]/85 text-mut backdrop-blur-md transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadImageMutation.isPending}
                  className={cn(
                    "flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-[#040a12] text-center transition-colors hover:border-cy/60 hover:text-cy cursor-pointer",
                    errors.coverImage
                      ? "border-red-500 text-red-400"
                      : "border-white/15 text-mut",
                  )}
                >
                  {uploadImageMutation.isPending ? (
                    <>
                      <Loader2 size={20} className="animate-spin text-cy" />
                      <span className="font-mo text-xs text-tx">
                        Uploading cover image...
                      </span>
                    </>
                  ) : (
                    <>
                      <ImagePlus size={20} />
                      <span className="font-mo text-xs">
                        Click to upload cover image
                      </span>
                      <span className="text-[11px] text-mut/70">
                        PNG, JPG, WEBP
                      </span>
                    </>
                  )}
                </button>
              )}
              {errors.coverImage ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.coverImage}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Content *
              </label>
              <div
                data-color-mode="dark"
                className={cn(
                  "overflow-hidden rounded-xl border",
                  errors.content ? "border-red-500" : "border-white/10",
                )}
              >
                <MDEditor
                  value={form.content}
                  onChange={(val) => {
                    setForm((prev) => ({ ...prev, content: val ?? "" }));
                    clearFieldError("content");
                  }}
                  height={260}
                  preview="live"
                />
              </div>

              {errors.content ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.content}
                </p>
              ) : null}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 px-4 py-2.5 font-mo text-xs font-medium text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {isPending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : null}
                <span>{isEditing ? "Save Changes" : "Submit Post"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
