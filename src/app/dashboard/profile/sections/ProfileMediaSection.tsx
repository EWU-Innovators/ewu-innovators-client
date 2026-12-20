"use client";

import { useState } from "react";
import { Loader2, Save, X } from "lucide-react";
import { ProfileMediaHeader } from "@/app/dashboard/profile/sections/components/ProfileMediaHeader";
import {
  useMyProfile,
  useUploadCoverImage,
  useUploadProfileImage,
} from "@/hooks/queries/useProfile";

export function ProfileMediaSection() {
  const { data: profile, isLoading } = useMyProfile();
  const uploadAvatarMutation = useUploadProfileImage();
  const uploadCoverMutation = useUploadCoverImage();

  const [pendingAvatarFile, setPendingAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(null);
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);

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
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
    setPendingAvatarFile(file);
    setAvatarPreviewUrl(URL.createObjectURL(file));
  };

  const handleCoverSelect = async (file: File) => {
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setPendingCoverFile(file);
    setCoverPreviewUrl(URL.createObjectURL(file));
  };

  const handleDiscard = () => {
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setPendingAvatarFile(null);
    setAvatarPreviewUrl(null);
    setPendingCoverFile(null);
    setCoverPreviewUrl(null);
  };

  const handleSaveMedia = async () => {
    const tasks: Promise<unknown>[] = [];
    if (pendingAvatarFile) {
      tasks.push(uploadAvatarMutation.mutateAsync(pendingAvatarFile));
    }
    if (pendingCoverFile) {
      tasks.push(uploadCoverMutation.mutateAsync(pendingCoverFile));
    }
    await Promise.all(tasks);
    handleDiscard();
  };

  const hasPendingChanges = Boolean(pendingAvatarFile || pendingCoverFile);
  const isSaving =
    uploadAvatarMutation.isPending || uploadCoverMutation.isPending;

  return (
    <div className="space-y-3">
      <ProfileMediaHeader
        fullName={profile.fullName ?? ""}
        image={avatarPreviewUrl ?? profile.user?.image ?? ""}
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
