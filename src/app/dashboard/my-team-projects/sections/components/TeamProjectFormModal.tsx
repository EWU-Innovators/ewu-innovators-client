"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Loader2, Trash2, Upload, X } from "lucide-react";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
import { toast } from "sonner";
import {
  useCreateTeamProject,
  useUpdateTeamProject,
  useUploadTeamProjectImage,
} from "@/hooks/queries/useTeamProjects";
import type { TeamProjectItem } from "@/types/team-project.types";

interface TeamProjectFormModalProps {
  open: boolean;
  onClose: () => void;
  project?: TeamProjectItem | null;
}

export function TeamProjectFormModal({
  open,
  onClose,
  project,
}: TeamProjectFormModalProps) {
  const createMutation = useCreateTeamProject();
  const updateMutation = useUpdateTeamProject();
  const uploadImageMutation = useUploadTeamProjectImage();

  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl ?? "");
  const [githubClientUrl, setGithubClientUrl] = useState(
    project?.githubClientUrl ?? "",
  );
  const [githubServerUrl, setGithubServerUrl] = useState(
    project?.githubServerUrl ?? "",
  );
  const [tags, setTags] = useState<string[]>(project?.tags ?? []);
  const [tagInput, setTagInput] = useState("");
  const [coverImage, setCoverImage] = useState(project?.coverImage ?? "");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const isEditing = Boolean(project);
  const isUploading = uploadImageMutation.isPending;
  const isSubmitting =
    isUploading || createMutation.isPending || updateMutation.isPending;
  const previewSrc = localPreviewUrl ?? coverImage;

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    setPendingFile(file);
    setLocalPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    setLocalPreviewUrl(null);
    setPendingFile(null);
    setCoverImage("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    let finalCoverImage = coverImage;

    if (pendingFile) {
      try {
        finalCoverImage = await uploadImageMutation.mutateAsync(pendingFile);
      } catch {
        return;
      }
    }

    const payload = {
      title: title.trim(),
      description: description.trim() || undefined,
      coverImage: finalCoverImage || undefined,
      liveUrl: liveUrl.trim() || undefined,
      githubClientUrl: githubClientUrl.trim() || undefined,
      githubServerUrl: githubServerUrl.trim() || undefined,
      tags,
      participantIds: project?.participantIds ?? [],
    };

    if (isEditing && project) {
      updateMutation.mutate(
        { id: project.id, payload },
        { onSuccess: () => onClose() },
      );
    } else {
      createMutation.mutate(payload, { onSuccess: () => onClose() });
    }
  };

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#06101a] p-6 shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="font-d text-lg font-bold text-tx">
            {isEditing ? "Edit Team Project" : "New Team Project"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut hover:text-tx"
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="EWU Innovators Portal"
              className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Description
            </label>
            <div
              data-color-mode="dark"
              className="overflow-hidden rounded-xl border border-white/10"
            >
              <MDEditor
                value={description}
                onChange={(val) => setDescription(val ?? "")}
                height={200}
                preview="edit"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Cover Image
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              disabled={isSubmitting}
              className="hidden"
            />
            {previewSrc ? (
              <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#040a12]">
                <Image
                  src={previewSrc}
                  alt="Cover preview"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
                {isUploading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs">
                    <Loader2 size={20} className="animate-spin text-cy" />
                  </div>
                ) : null}
                <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSubmitting}
                    className="cursor-pointer rounded-lg border border-white/15 bg-[#040a12]/85 px-2.5 py-1 font-mo text-[11px] text-tx backdrop-blur-md transition-colors hover:border-cy hover:text-cy"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    disabled={isSubmitting}
                    aria-label="Remove cover image"
                    className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-white/15 bg-[#040a12]/85 text-mut backdrop-blur-md transition-colors hover:border-red-500/60 hover:text-red-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isSubmitting}
                className="flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-[#040a12] text-center text-mut transition-colors hover:border-cy/60 hover:text-cy"
              >
                {isUploading ? (
                  <Loader2 size={20} className="animate-spin text-cy" />
                ) : (
                  <Upload size={20} />
                )}
                <span className="font-mo text-xs">
                  {isUploading ? "Uploading..." : "Click to upload cover image"}
                </span>
              </button>
            )}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Tech
            </label>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#040a12] px-3 py-2.5 focus-within:border-cy/60">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cy/35 bg-cy/10 px-2.5 py-1 font-mo text-xs text-cy"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setTags((prev) => prev.filter((t) => t !== tag))
                    }
                    aria-label={`Remove ${tag}`}
                    className="cursor-pointer text-cy/80 hover:text-white"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    const trimmed = tagInput.replace(/,$/, "").trim();
                    if (trimmed && !tags.includes(trimmed)) {
                      setTags((prev) => [...prev, trimmed]);
                    }
                    setTagInput("");
                  } else if (
                    e.key === "Backspace" &&
                    !tagInput &&
                    tags.length > 0
                  ) {
                    setTags((prev) => prev.slice(0, -1));
                  }
                }}
                placeholder={
                  tags.length > 0 ? "Add another tech..." : "Add a tech..."
                }
                className="min-w-[140px] flex-1 bg-transparent text-sm text-tx placeholder:text-mut outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Live URL
            </label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                GitHub Client URL
              </label>
              <input
                type="url"
                value={githubClientUrl}
                onChange={(e) => setGithubClientUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                GitHub Server URL
              </label>
              <input
                type="url"
                value={githubServerUrl}
                onChange={(e) => setGithubServerUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-white/10 px-4 py-2 font-mo text-xs text-mut hover:text-tx"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded-xl bg-cy px-4 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
