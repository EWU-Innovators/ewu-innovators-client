"use client";

import { useState } from "react";
import Image from "next/image";
import type { ChangeEvent } from "react";
import { Camera, Loader2, Pencil } from "lucide-react";
import { ImageCropModal } from "@/app/dashboard/profile/sections/components/ImageCropModal";

interface ProfileMediaHeaderProps {
  fullName: string;
  image: string;
  coverImage: string;
  uploadingAvatar: boolean;
  uploadingCover: boolean;
  onAvatarChange: (file: File) => void;
  onCoverChange: (file: File) => void;
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "ME"
  );
}

export function ProfileMediaHeader({
  fullName,
  image,
  coverImage,
  uploadingAvatar,
  uploadingCover,
  onAvatarChange,
  onCoverChange,
}: ProfileMediaHeaderProps) {
  const [cropFile, setCropFile] = useState<File | null>(null);

  const handleFile =
    (cb: (file: File) => void) => (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) cb(file);
      event.target.value = "";
    };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#06101a]/95">
      {/* Cover Image (LinkedIn 4:1 ratio) */}
      <div className="relative aspect-4/1 w-full overflow-hidden border-b border-white/8 bg-[#040a12]">
        {coverImage ? (
          <Image
            src={coverImage}
            alt="Profile cover"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(var(--cy-rgb),0.25),transparent_55%),radial-gradient(circle_at_82%_70%,rgba(var(--cy-rgb),0.16),transparent_50%),repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_28px),repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_28px)]"
          />
        )}

        <label
          aria-label="Change cover"
          className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/65 p-2 font-mo text-xs text-tx backdrop-blur-md transition-colors hover:border-cy hover:text-cy sm:right-4 sm:bottom-4 sm:px-3.5 sm:py-1.5"
        >
          {uploadingCover ? (
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
          ) : (
            <Camera size={14} aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {uploadingCover ? "Uploading..." : "Change cover"}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile(onCoverChange)}
            disabled={uploadingCover}
            className="hidden"
          />
        </label>
      </div>

      {/* Avatar Row */}
      <div className="flex flex-col items-center gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:px-8">
        <label
          aria-label="Change profile picture"
          className="group relative -mt-14 h-28 w-28 shrink-0 cursor-pointer sm:-mt-16 sm:h-32 sm:w-32"
        >
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#06101a] bg-[#040b14] ring-2 ring-cl">
            {image ? (
              <Image
                src={image}
                alt={fullName || "Profile avatar"}
                fill
                sizes="128px"
                className="object-cover object-top transition-opacity group-hover:opacity-80"
              />
            ) : (
              <div className="grid h-full w-full place-items-center font-d text-3xl font-bold text-cy">
                {getInitials(fullName)}
              </div>
            )}
          </div>

          <span className="absolute right-0.5 bottom-0.5 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0a192b] text-tx shadow-md transition-colors group-hover:border-cy group-hover:text-cy">
            {uploadingAvatar ? (
              <Loader2
                size={14}
                className="animate-spin text-cy"
                aria-hidden="true"
              />
            ) : (
              <Pencil size={14} aria-hidden="true" />
            )}
          </span>

          <input
            type="file"
            accept="image/*"
            onChange={handleFile((file) => setCropFile(file))}
            disabled={uploadingAvatar}
            className="hidden"
          />
        </label>

        <div className="text-center sm:pb-1 sm:text-left">
          <h2 className="font-d text-xl font-bold text-tx sm:text-2xl">
            {fullName || "Your Profile"}
          </h2>
          <p className="mt-0.5 font-mo text-xs text-mut">
            Click your avatar or cover banner to upload a new photo
          </p>
        </div>
      </div>

      {cropFile ? (
        <ImageCropModal
          file={cropFile}
          aspect={1}
          circular
          onCancel={() => setCropFile(null)}
          onConfirm={(cropped) => {
            setCropFile(null);
            onAvatarChange(cropped);
          }}
        />
      ) : null}
    </div>
  );
}
