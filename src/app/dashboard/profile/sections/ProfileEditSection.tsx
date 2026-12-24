"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Save } from "lucide-react";
import { SkillsTagInput } from "@/app/dashboard/profile/sections/components/SkillsTagInput";
import { useMyProfile, useUpdateMyProfile } from "@/hooks/queries/useProfile";
import type { PublicProfile } from "@/types/profile.types";
import { cn } from "@/utils/cn";
import { updateProfileSchema } from "@/validation/profile.validation";

interface ProfileFormState {
  fullName: string;
  username: string;
  studentId: string;
  bio: string;
  image: string;
  coverImage: string;
  skills: string[];
  github: string;
  linkedin: string;
  portfolio: string;
}

function toFormState(profile: PublicProfile): ProfileFormState {
  return {
    fullName: profile.fullName ?? "",
    username: profile.username ?? "",
    studentId: profile.studentId ?? "",
    bio: profile.bio ?? "",
    image: profile.user?.image ?? "",
    coverImage: profile.coverImage ?? "",
    skills: profile.skills ?? [],
    github: profile.socialLinks?.github ?? "",
    linkedin: profile.socialLinks?.linkedin ?? "",
    portfolio:
      profile.portfolioUrl ??
      profile.socialLinks?.portfolio ??
      profile.socialLinks?.website ??
      "",
  };
}

function isFormEqual(a: ProfileFormState, b: ProfileFormState): boolean {
  return (
    a.fullName === b.fullName &&
    a.username === b.username &&
    a.studentId === b.studentId &&
    a.bio === b.bio &&
    a.image === b.image &&
    a.coverImage === b.coverImage &&
    a.github === b.github &&
    a.linkedin === b.linkedin &&
    a.portfolio === b.portfolio &&
    a.skills.length === b.skills.length &&
    a.skills.every((s, i) => s === b.skills[i])
  );
}

function ProfileFormContent({ profile }: { profile: PublicProfile }) {
  const initial = useMemo(() => toFormState(profile), [profile]);
  const [form, setForm] = useState<ProfileFormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateMutation = useUpdateMyProfile();

  const isDirty = !isFormEqual(form, initial);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isDirty) return;

    const payload: Record<string, unknown> = {
      fullName: form.fullName,
      username: form.username,
      studentId: form.studentId || undefined,
      bio: form.bio || undefined,
      skills: form.skills,
      socialLinks: {
        github: form.github || undefined,
        linkedin: form.linkedin || undefined,
        portfolio: form.portfolio || undefined,
      },
    };

    if (form.image !== initial.image) {
      payload.image = form.image || undefined;
    }
    if (form.coverImage !== initial.coverImage) {
      payload.coverImage = form.coverImage || undefined;
    }

    const parsed = updateProfileSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    updateMutation.mutate(
      parsed.data as Parameters<typeof updateMutation.mutate>[0],
    );
  };

  const portfolioError =
    errors["socialLinks.portfolio"] ?? errors.portfolioUrl ?? "";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, fullName: e.target.value }));
                clearFieldError("fullName");
              }}
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx focus:outline-none",
                errors.fullName
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors.fullName ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Username
            </label>
            <input
              type="text"
              value={form.username}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, username: e.target.value }));
                clearFieldError("username");
              }}
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx focus:outline-none",
                errors.username
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors.username ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.username}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Student ID
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={13}
              value={form.studentId}
              onChange={(e) => {
                const formatted = formatStudentId(e.target.value);
                setForm((prev) => ({ ...prev, studentId: formatted }));
                clearFieldError("studentId");
              }}
              placeholder="xxxx-x-xx-xxx"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors.studentId
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors.studentId ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.studentId}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="font-mo text-xs text-mut">Bio</label>
            <span className="font-mo text-[0.7rem] text-mut">
              {form.bio.length}/300
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={300}
            value={form.bio}
            onChange={(e) => {
              setForm((prev) => ({
                ...prev,
                bio: e.target.value.slice(0, 300),
              }));
              clearFieldError("bio");
            }}
            placeholder="Write a short bio about yourself..."
            className={cn(
              "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
              errors.bio ? "border-red-500" : "border-white/10 focus:border-cy",
            )}
          />
          {errors.bio ? (
            <p className="mt-1.5 font-mo text-xs text-red-500">{errors.bio}</p>
          ) : null}
        </div>

        <div className="mt-5">
          <label className="mb-1.5 block font-mo text-xs text-mut">
            Skills &amp; Tech Stack
          </label>
          <SkillsTagInput
            skills={form.skills}
            onChange={(skills) => setForm((prev) => ({ ...prev, skills }))}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              GitHub URL
            </label>
            <input
              type="url"
              value={form.github}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, github: e.target.value }));
                clearFieldError("socialLinks.github");
              }}
              placeholder="https://github.com/..."
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors["socialLinks.github"]
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors["socialLinks.github"] ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors["socialLinks.github"]}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={form.linkedin}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, linkedin: e.target.value }));
                clearFieldError("socialLinks.linkedin");
              }}
              placeholder="https://linkedin.com/in/..."
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors["socialLinks.linkedin"]
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors["socialLinks.linkedin"] ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors["socialLinks.linkedin"]}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Portfolio URL
            </label>
            <input
              type="url"
              value={form.portfolio}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, portfolio: e.target.value }));
                clearFieldError("socialLinks.portfolio");
                clearFieldError("portfolioUrl");
              }}
              placeholder="https://yourportfolio.com"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                portfolioError
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {portfolioError ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {portfolioError}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-7 flex justify-end border-t border-white/8 pt-5">
          <button
            type="submit"
            disabled={!isDirty || updateMutation.isPending}
            className="inline-flex items-center gap-2 rounded-full bg-cy px-6 py-2.5 font-d text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            {updateMutation.isPending ? (
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <Save size={16} aria-hidden="true" />
            )}
            <span>
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}

function formatStudentId(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 4) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  if (digits.length <= 7) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 5)}-${digits.slice(5)}`;
  }
  return `${digits.slice(0, 4)}-${digits.slice(4, 5)}-${digits.slice(5, 7)}-${digits.slice(7)}`;
}

export function ProfileEditSection() {
  const { data: profile, isLoading, isError } = useMyProfile();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-56 rounded-3xl border border-white/10 bg-white/5" />
        <div className="h-96 rounded-3xl border border-white/10 bg-white/5" />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-300">
        Unable to load your profile. Please make sure you are signed in.
      </div>
    );
  }

  const formKey =
    profile.updatedAt ?? profile.id ?? profile.username ?? "profile";

  return <ProfileFormContent key={formKey} profile={profile} />;
}
