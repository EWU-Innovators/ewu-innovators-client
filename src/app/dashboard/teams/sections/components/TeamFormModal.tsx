"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2, X } from "lucide-react";
import {
  useCreateTeam,
  useUpdateTeam,
  useUploadTeamCoverImage,
} from "@/hooks/queries/useTeams";
import type { TeamItem } from "@/types/team.types";
import { cn } from "@/utils/cn";

interface TeamFormModalProps {
  open: boolean;
  team: TeamItem | null;
  onClose: () => void;
}

export function TeamFormModal({ open, team, onClose }: TeamFormModalProps) {
  if (!open) return null;

  return (
    <TeamFormModalContent key={team?.id ?? "new"} team={team} onClose={onClose} />
  );
}

function TeamFormModalContent({
  team,
  onClose,
}: {
  team: TeamItem | null;
  onClose: () => void;
}) {
  const isEditing = Boolean(team);
  const [name, setName] = useState(team?.name ?? "");
  const [description, setDescription] = useState(team?.description ?? "");
  const [coverImage, setCoverImage] = useState(team?.coverImage ?? "");
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(team?.isActive ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const createMutation = useCreateTeam();
  const updateMutation = useUpdateTeam();
  const uploadCoverMutation = useUploadTeamCoverImage();
  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    uploadCoverMutation.isPending;

  const handleCoverFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    const previewUrl = URL.createObjectURL(file);
    setPendingCoverFile(file);
    setLocalPreviewUrl(previewUrl);
    setCoverImage(previewUrl);
    clearFieldError("coverImage");
  };

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = "Team name is required";
    if (!description.trim()) {
      nextErrors.description = "Team description is required";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const uploadedCoverUrl = pendingCoverFile
      ? await uploadCoverMutation.mutateAsync(pendingCoverFile)
      : coverImage.trim() || undefined;

    if (isEditing && team) {
      await updateMutation.mutateAsync({
        teamId: team.id,
        payload: {
          name: name.trim(),
          description: description.trim(),
          coverImage: uploadedCoverUrl,
          isActive,
        },
      });
    } else {
      await createMutation.mutateAsync({
        name: name.trim(),
        description: description.trim(),
        coverImage: uploadedCoverUrl,
      });
    }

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
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-d text-xl font-bold text-tx">
                {isEditing ? "Edit Team" : "Create Team"}
              </h2>
              <p className="mt-0.5 text-xs text-mut">
                {isEditing
                  ? "Update team details and active status."
                  : "Create a new engineering or research track."}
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
                Team Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError("name");
                }}
                placeholder="e.g. Web Track"
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                  errors.name
                    ? "border-red-500"
                    : "border-white/10 focus:border-cy",
                )}
              />
              {errors.name ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Description *
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearFieldError("description");
                }}
                placeholder="What does this team focus on?"
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                  errors.description
                    ? "border-red-500"
                    : "border-white/10 focus:border-cy",
                )}
              />
              {errors.description ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.description}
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
              {coverImage ? (
                <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#040a12]">
                  <Image
                    src={coverImage}
                    alt="Team cover preview"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 512px"
                    className="object-cover"
                  />
                  <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isPending}
                      className="rounded-lg border border-white/15 bg-[#040a12]/85 px-2.5 py-1 font-mo text-[11px] text-tx backdrop-blur-md transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (localPreviewUrl) {
                          URL.revokeObjectURL(localPreviewUrl);
                        }
                        setLocalPreviewUrl(null);
                        setPendingCoverFile(null);
                        setCoverImage("");
                      }}
                      disabled={isPending}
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
                  disabled={isPending}
                  className={cn(
                    "flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-[#040a12] text-center transition-colors hover:border-cy/60 hover:text-cy cursor-pointer",
                    errors.coverImage
                      ? "border-red-500 text-red-400"
                      : "border-white/15 text-mut",
                  )}
                >
                  <ImagePlus size={20} />
                  <span className="font-mo text-xs">
                    Click to upload cover image
                  </span>
                  <span className="text-[11px] text-mut/70">PNG, JPG, WEBP</span>
                </button>
              )}
              {errors.coverImage ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.coverImage}
                </p>
              ) : null}
            </div>

            {isEditing ? (
              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-tx">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-[#040a12] accent-cy"
                />
                <span>Team is active</span>
              </label>
            ) : null}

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
                <span>{isEditing ? "Save Changes" : "Create Team"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
