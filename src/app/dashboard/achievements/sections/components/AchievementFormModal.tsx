"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Loader2, Trash2, Upload, X } from "lucide-react";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });
import { toast } from "sonner";
import { useAxiosSecure } from "@/hooks/axios/useAxios";
import {
  useCreateAchievement,
  useUpdateAchievement,
} from "@/hooks/queries/useAchievements";
import type { AchievementItem } from "@/types/achievement.types";

interface AchievementFormModalProps {
  open: boolean;
  onClose: () => void;
  achievement?: AchievementItem | null;
}

export function AchievementFormModal({
  open,
  onClose,
  achievement,
}: AchievementFormModalProps) {
  const axios = useAxiosSecure();
  const createMutation = useCreateAchievement();
  const updateMutation = useUpdateAchievement();

  const [title, setTitle] = useState(achievement?.title ?? "");
  const [eventName, setEventName] = useState(achievement?.eventName ?? "");
  const [date, setDate] = useState(
    achievement?.date ? achievement.date.slice(0, 10) : "",
  );
  const [description, setDescription] = useState(
    achievement?.description ?? "",
  );
  const [coverImage, setCoverImage] = useState(achievement?.coverImage ?? "");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const isEditing = Boolean(achievement);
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
      const formData = new FormData();
      formData.append("file", pendingFile);
      setIsUploading(true);
      try {
        const res = await axios.post<{
          data?: { url?: string; imageUrl?: string };
          url?: string;
          imageUrl?: string;
        }>("/upload/achievement-image", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const uploadedUrl =
          res.data?.data?.url ??
          res.data?.data?.imageUrl ??
          res.data?.url ??
          res.data?.imageUrl;
        if (!uploadedUrl) {
          toast.error("Failed to upload image");
          setIsUploading(false);
          return;
        }
        finalCoverImage = uploadedUrl;
      } catch {
        toast.error("Failed to upload image");
        setIsUploading(false);
        return;
      }
      setIsUploading(false);
    }

    const payload = {
      title: title.trim(),
      eventName: eventName.trim() || undefined,
      date: date || undefined,
      description: description.trim() || undefined,
      coverImage: finalCoverImage || undefined,
      participantIds: achievement?.participantIds ?? [],
    };

    if (isEditing && achievement) {
      updateMutation.mutate(
        { id: achievement.id, payload },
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
            {isEditing ? "Edit Achievement" : "New Achievement"}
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
              placeholder="1st Place at ICPC Regional"
              className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Event Name
              </label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="ICPC Dhaka Regional"
                className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-cy/60"
              />
            </div>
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
                height={220}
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
                disabled={isUploading}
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
              disabled={isSubmitting || isUploading}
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
