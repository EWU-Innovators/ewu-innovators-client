"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Globe, Pencil, X } from "lucide-react";
import { ProfileContactModal } from "@/app/(public)/members/[username]/sections/components/ProfileContactModal";
import { useSession } from "@/lib/auth-client";
import type { PublicProfile } from "@/types/profile.types";

interface ProfileHeroSectionProps {
  profile: PublicProfile;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ProfileHeroSection({ profile }: ProfileHeroSectionProps) {
  const { data: session } = useSession();
  const isOwnProfile = Boolean(session?.user?.id === profile.userId);
  const [preview, setPreview] = useState<{ src: string; alt: string } | null>(
    null,
  );

  useEffect(() => {
    if (!preview) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [preview]);

  const portfolioHref =
    profile.portfolioUrl ??
    profile.socialLinks?.portfolio ??
    profile.socialLinks?.website ??
    null;

  const socialEntries = Object.entries(profile.socialLinks ?? {}).filter(
    (entry): entry is [string, string] =>
      Boolean(entry[1]) && entry[0] !== "portfolio" && entry[0] !== "website",
  );

  return (
    <div className="px-0 sm:px-[var(--pad)]">
      <div className="mx-auto max-w-5xl">
        {/* Cover Image Banner (LinkedIn 4:1 ratio — 1584x396) */}
        <div className="relative aspect-4/1 w-full overflow-hidden rounded-none border-x-0 border-t border-b-0 border-white/10 bg-[#040a12] sm:rounded-t-3xl sm:border-x">
          {profile.coverImage ? (
            <button
              type="button"
              onClick={() =>
                setPreview({
                  src: profile.coverImage as string,
                  alt: `${profile.fullName} cover`,
                })
              }
              aria-label="Preview cover image"
              className="relative block h-full w-full cursor-pointer"
            >
              <Image
                src={profile.coverImage}
                alt={`${profile.fullName} cover`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover transition-transform duration-300 hover:scale-[1.01]"
              />
            </button>
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(var(--cy-rgb),0.28),transparent_55%),radial-gradient(circle_at_82%_70%,rgba(var(--cy-rgb),0.18),transparent_50%),repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_28px),repeating-linear-gradient(90deg,rgba(255,255,255,0.035)_0_1px,transparent_1px_28px)]"
            />
          )}
        </div>

        {/* Profile Header Body */}
        <div className="relative rounded-none border-x-0 border-b border-t-0 border-white/10 bg-[#06101a]/95 px-5 pt-2 pb-9 sm:rounded-b-3xl sm:border-x sm:px-8 sm:pt-3 sm:pb-11">
          {isOwnProfile ? (
            <Link
              href="/dashboard/profile"
              aria-label="Edit Profile"
              className="absolute top-3 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 font-mo text-xs font-medium text-tx transition-colors duration-200 hover:border-cy hover:text-cy sm:top-5 sm:right-8 sm:px-3.5"
            >
              <Pencil size={12} aria-hidden="true" />
              <span className="hidden sm:inline">Edit Profile</span>
            </Link>
          ) : null}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
              {/* Circular Avatar overlapping cover */}
              <div className="relative mx-auto -mt-20 h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#06101a] bg-[#040b14] ring-2 ring-cl sm:mx-0 sm:self-start sm:-mt-18 sm:h-40 sm:w-40">
                {profile.user.image ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreview({
                        src: profile.user.image as string,
                        alt: profile.fullName,
                      })
                    }
                    aria-label="Preview profile picture"
                    className="relative block h-full w-full cursor-pointer"
                  >
                    <Image
                      src={profile.user.image}
                      alt={profile.fullName}
                      fill
                      sizes="160px"
                      className="object-cover object-top transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                ) : (
                  <div className="grid h-full w-full place-items-center font-d text-4xl font-bold text-cy">
                    {getInitials(profile.fullName)}
                  </div>
                )}
              </div>

              {/* Name + Designation + Bio */}
              <div className="w-full flex-1 pb-1 text-center sm:text-left">
                <h1 className="break-words font-d text-2xl font-extrabold tracking-tight text-tx sm:text-4xl">
                  {profile.fullName}
                </h1>
                <p className="mt-1 font-mo text-xs font-medium tracking-wide text-cy sm:text-sm">
                  {profile.designation} · EWU Innovators
                </p>

                <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9cb3cb] sm:mx-0">
                  {profile.bio ??
                    "Member at EWU Innovators — building web, mobile, security, and robotics projects on campus."}
                </p>

                {portfolioHref ? (
                  <a
                    href={portfolioHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-mo text-xs font-medium text-cy hover:underline"
                  >
                    <Globe size={12} aria-hidden="true" />
                    <span>Portfolio</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Social Links + Contact Info Modal Trigger */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end sm:pb-2">
              {socialEntries.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mo text-xs font-medium text-tx transition-colors duration-200 hover:border-cy hover:text-cy"
                >
                  <span>{platform}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ))}
              <ProfileContactModal profile={profile} />
            </div>
          </div>
        </div>
      </div>

      {preview ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={preview.alt}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-110 grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setPreview(null)}
            className="fixed top-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-tx transition-colors hover:border-cy hover:text-cy cursor-pointer"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <div
            className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-white/12 bg-[#06101a]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={preview.src}
              alt={preview.alt}
              width={1600}
              height={1200}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="max-h-[85vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
