"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, X } from "lucide-react";
import { ProfileMediaHeader } from "@/app/dashboard/profile/sections/components/ProfileMediaHeader";
import {
  useMyProfile,
  useUpdateMyProfile,
  useUploadCoverImage,
  useUploadProfileImage,
} from "@/hooks/queries/useProfile";

export function ProfileMediaSection() {
  const { data: profile, isLoading } = useMyProfile();
  const uploadAvatarMutation = useUploadProfileImage();
  const uploadCoverMutation = useUploadCoverImage();
  const updateProfileMutation = useUpdateMyProfile({ showToast: false });

  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    };
  }, [coverPreviewUrl]);

  if (isLoading || !profile) {
    return (
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#06101a]/95">
        <div className="h-44 w-full animate-pulse bg-white/5 sm:h-52" />
        <div className="px-6 pb-6">
          <div className="-mt-12 h-24 w-24 animate-pulse rounded-full border-4 border-[#06101a] bg-white/10 sm:-mt-14 sm:h-28 sm:w-28" />
        </div>
      </div>
    );
  }

  const handleAvatarSelect = async (file: File) => {
    try {
      const imageUrl = await uploadAvatarMutation.mutateAsync(file);
      if (imageUrl) {
        await updateProfileMutation.mutateAsync({ image: imageUrl });
      }
    } catch {
      // Errors are handled by mutation onError toasts
    }
  };

  const handleCoverSelect = (file: File) => {
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setPendingCoverFile(file);
    setCoverPreviewUrl(URL.createObjectURL(file));
  };

  const clearCoverPending = () => {
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setPendingCoverFile(null);
    setCoverPreviewUrl(null);
  };

  const handleDiscard = () => {
    clearCoverPending();
  };

  const handleSaveMedia = async () => {
    if (!pendingCoverFile) return;

    try {
      const coverUrl = await uploadCoverMutation.mutateAsync(pendingCoverFile);
      if (coverUrl) {
        await updateProfileMutation.mutateAsync({ coverImage: coverUrl });
      }
      clearCoverPending();
    } catch {
      // Errors are handled by mutation onError toasts
    }
  };

  const hasPendingChanges = Boolean(pendingCoverFile);
  const isSaving =
    uploadCoverMutation.isPending || updateProfileMutation.isPending;

  return (
    <div className="space-y-3">
      <ProfileMediaHeader
        fullName={profile.fullName ?? ""}
        image={profile.user?.image ?? ""}
        coverImage={coverPreviewUrl ?? profile.coverImage ?? ""}
        uploadingAvatar={uploadAvatarMutation.isPending}
        uploadingCover={uploadCoverMutation.isPending}
        onAvatarChange={handleAvatarSelect}
        onCoverChange={handleCoverSelect}
      />

      {hasPendingChanges ? (
        <div className="flex items-center justify-end gap-2.5 rounded-2xl border border-cy/25 bg-[#06101a]/95 px-4 py-3">
          <button
            type="button"
            onClick={handleDiscard}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 font-mo text-xs text-mut transition-colors hover:border-white/25 hover:text-tx disabled:opacity-50 cursor-pointer"
          >
            <X size={13} />
            <span>Discard</span>
          </button>
          <button
            type="button"
            onClick={handleSaveMedia}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cy px-4 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {isSaving ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Save size={13} />
            )}
            <span>{isSaving ? "Uploading..." : "Save Media"}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
