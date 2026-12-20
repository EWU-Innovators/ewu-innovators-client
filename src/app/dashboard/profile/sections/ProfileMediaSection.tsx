"use client";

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

  const handleAvatarUpload = async (file: File) => {
    await uploadAvatarMutation.mutateAsync(file);
  };

  const handleCoverUpload = async (file: File) => {
    await uploadCoverMutation.mutateAsync(file);
  };

  return (
    <ProfileMediaHeader
      fullName={profile.fullName ?? ""}
      image={profile.user?.image ?? ""}
      coverImage={profile.coverImage ?? ""}
      uploadingAvatar={uploadAvatarMutation.isPending}
      uploadingCover={uploadCoverMutation.isPending}
      onAvatarChange={handleAvatarUpload}
      onCoverChange={handleCoverUpload}
    />
  );
}
