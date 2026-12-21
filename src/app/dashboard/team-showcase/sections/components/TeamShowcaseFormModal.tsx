"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2, X } from "lucide-react";
import {
  useAllProfilesForSelect,
  useCreateTeamShowcase,
  useUpdateTeamShowcase,
  useUploadTeamShowcaseImage,
} from "@/hooks/queries/useTeamShowcase";
import type { TeamShowcaseItem } from "@/types/team-showcase.types";
import { cn } from "@/utils/cn";

interface TeamShowcaseFormModalProps {
  open: boolean;
  item: TeamShowcaseItem | null;
  nextOrder: number;
  existingProfileIds: string[];
  onClose: () => void;
}

export function TeamShowcaseFormModal({
  open,
  item,
  nextOrder,
  existingProfileIds,
  onClose,
}: TeamShowcaseFormModalProps) {
  if (!open) return null;

  return (
    <TeamShowcaseFormModalContent
      key={item?.id ?? "new"}
      item={item}
      nextOrder={nextOrder}
      existingProfileIds={existingProfileIds}
      onClose={onClose}
    />
  );
}

function TeamShowcaseFormModalContent({
  item,
  nextOrder,
  existingProfileIds,
  onClose,
}: {
  item: TeamShowcaseItem | null;
  nextOrder: number;
  existingProfileIds: string[];
  onClose: () => void;
}) {
  const isEditing = Boolean(item);
  const { data: profiles = [], isLoading: isProfilesLoading } =
    useAllProfilesForSelect(!isEditing);
  const availableProfiles = profiles.filter(
    (p) => !existingProfileIds.includes(p.id),
  );

  const [profileId, setProfileId] = useState(item?.profileId ?? "");
  const [designation, setDesignation] = useState(
    item?.profile?.designation ?? "",
  );
  const [displayOrder, setDisplayOrder] = useState(
    String(item?.displayOrder ?? nextOrder),
  );
  const [image, setImage] = useState(item?.image ?? "");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const createMutation = useCreateTeamShowcase();
  const updateMutation = useUpdateTeamShowcase();
  const uploadMutation = useUploadTeamShowcaseImage();

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    uploadMutation.isPending;

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    const previewUrl = URL.createObjectURL(file);
    setPendingFile(file);
    setLocalPreviewUrl(previewUrl);
    setImage(previewUrl);
    clearFieldError("image");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!isEditing && !profileId) {
      nextErrors.profileId = "Please select a member profile";
    }
    if (!image && !pendingFile) {
      nextErrors.image = "Showcase image is required";
    }
    const orderNum = Number(displayOrder);
    if (!Number.isInteger(orderNum) || orderNum < 1) {
      nextErrors.displayOrder = "Display order must be at least 1";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const uploadedImageUrl = pendingFile
      ? await uploadMutation.mutateAsync(pendingFile)
      : image;

    if (isEditing && item) {
      await updateMutation.mutateAsync({
        id: item.id,
        payload: {
          image: uploadedImageUrl,
          displayOrder: orderNum,
          designation: designation.trim() || undefined,
        },
      });
    } else {
      await createMutation.mutateAsync({
        profileId,
        image: uploadedImageUrl,
        displayOrder: orderNum,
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
                {isEditing ? "Edit Showcase Member" : "Add Showcase Member"}
              </h2>
              <p className="mt-0.5 text-xs text-mut">
                {isEditing
                  ? "Update showcase photo, designation, or display order."
                  : "Feature a member in the public Team Showcase."}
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
            {!isEditing ? (
              <div>
                <label className="mb-1.5 block font-mo text-xs text-mut">
                  Member Profile *
                </label>
                <select
                  value={profileId}
                  onChange={(e) => {
                    setProfileId(e.target.value);
                    clearFieldError("profileId");
                  }}
                  disabled={isProfilesLoading}
                  className={cn(
                    "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx focus:outline-none",
                    errors.profileId
                      ? "border-red-500"
                      : "border-white/10 focus:border-cy",
                  )}
                >
                  <option value="">
                    {isProfilesLoading
                      ? "Loading profiles..."
                      : "Select a member..."}
                  </option>
                  {availableProfiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} (@{p.username})
                    </option>
                  ))}
                </select>
                {errors.profileId ? (
                  <p className="mt-1.5 font-mo text-xs text-red-500">
                    {errors.profileId}
                  </p>
                ) : null}
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-1.5 block font-mo text-xs text-mut">
                    Member
                  </label>
                  <input
                    type="text"
                    value={item?.profile.fullName ?? ""}
                    disabled
                    className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx opacity-65 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mo text-xs text-mut">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. President, Lead Developer"
                    className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:border-cy focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Display Order *
              </label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => {
                  setDisplayOrder(e.target.value);
                  clearFieldError("displayOrder");
                }}
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx focus:outline-none",
                  errors.displayOrder
                    ? "border-red-500"
                    : "border-white/10 focus:border-cy",
                )}
              />
              {errors.displayOrder ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.displayOrder}
                </p>
              ) : null}
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Showcase Image *
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              {image ? (
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-xl border border-white/10 bg-[#040a12]">
                  <Image
                    src={image}
                    alt="Showcase preview"
                    fill
                    unoptimized
                    sizes="260px"
                    className="object-cover object-top"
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
                        setPendingFile(null);
                        setImage("");
                      }}
                      disabled={isPending}
                      aria-label="Remove image"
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
                    "flex h-36 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-[#040a12] text-center transition-colors hover:border-cy/60 hover:text-cy cursor-pointer",
                    errors.image
                      ? "border-red-500 text-red-400"
                      : "border-white/15 text-mut",
                  )}
                >
                  <ImagePlus size={22} />
                  <span className="font-mo text-xs">
                    Click to upload showcase photo
                  </span>
                  <span className="text-[11px] text-mut/70">
                    PNG, JPG, WEBP
                  </span>
                </button>
              )}
              {errors.image ? (
                <p className="mt-1.5 font-mo text-xs text-red-500">
                  {errors.image}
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
                <span>{isEditing ? "Save Changes" : "Add Member"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
