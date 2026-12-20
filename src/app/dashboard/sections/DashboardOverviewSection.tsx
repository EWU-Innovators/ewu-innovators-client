"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  LayoutDashboard,
  Star,
  UserCheck,
} from "lucide-react";
import { ROLE_LABELS } from "@/data/dashboard.data";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import { useMyProjects } from "@/hooks/queries/useMemberProjects";
import { useMyProfile } from "@/hooks/queries/useProfile";
import type { UserRole } from "@/types/dashboard.types";

export function DashboardOverviewSection() {
  const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();
  const { data: profile, isLoading: isProfileLoading } = useMyProfile();
  const { data: projects = [], isLoading: isProjectsLoading } = useMyProjects();

  const isLoading = isUserLoading || isProfileLoading || isProjectsLoading;

  if (isLoading || !currentUser) {
    return (
      <div className="space-y-6">
        <div className="h-36 animate-pulse rounded-3xl border border-white/10 bg-[#06101a]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl border border-white/10 bg-[#06101a]"
            />
          ))}
        </div>
        <div className="h-56 animate-pulse rounded-3xl border border-white/10 bg-[#06101a]" />
      </div>
    );
  }

  const userRole = currentUser.role?.name as UserRole;
  const roleLabel = ROLE_LABELS[userRole] ?? "Member";

  const featuredCount = projects.filter((p) => p.isFeatured).length;
  const recentProjects = projects.slice(0, 3);

  const profileChecks = [
    Boolean(profile?.fullName),
    Boolean(profile?.username),
    Boolean(profile?.bio),
    Boolean(profile?.studentId),
    Boolean(profile?.skills?.length),
    Boolean(profile?.coverImage),
    Boolean(profile?.user?.image),
  ];
  const completionPct = Math.round(
    (profileChecks.filter(Boolean).length / profileChecks.length) * 100,
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(var(--cy-rgb),0.14),transparent_70%)]"
        />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cy/25 bg-cy/10 px-3 py-1 font-mo text-[11px] font-medium text-cy">
              <LayoutDashboard size={12} />
              <span>{roleLabel}</span>
            </span>
            <h1 className="mt-3 font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
              Welcome back, {currentUser.name}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-mut">
              Here&apos;s a quick snapshot of your profile and project activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {profile?.username ? (
              <Link
                href={`/members/${profile.username}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mo text-xs font-medium text-tx transition-colors hover:border-cy hover:text-cy"
              >
                <span>Public Profile</span>
                <ArrowUpRight size={14} />
              </Link>
            ) : null}
            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-1.5 rounded-xl bg-cy px-3.5 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
            >
              <span>Edit Profile</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-5">
          <div className="flex items-center justify-between text-mut">
            <span className="font-mo text-xs">My Projects</span>
            <FolderGit2 size={16} className="text-cy" />
          </div>
          <p className="mt-3 font-d text-3xl font-extrabold text-tx">
            {projects.length}
          </p>
          <p className="mt-1 text-xs text-mut">Total published projects</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-5">
          <div className="flex items-center justify-between text-mut">
            <span className="font-mo text-xs">Featured</span>
            <Star size={16} className="text-cy" />
          </div>
          <p className="mt-3 font-d text-3xl font-extrabold text-tx">
            {featuredCount}
          </p>
          <p className="mt-1 text-xs text-mut">Shown on your public profile</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-5">
          <div className="flex items-center justify-between text-mut">
            <span className="font-mo text-xs">Profile Completion</span>
            <UserCheck size={16} className="text-cy" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="font-d text-3xl font-extrabold text-tx">
              {completionPct}%
            </p>
            {completionPct === 100 ? (
              <CheckCircle2 size={15} className="text-cy" />
            ) : null}
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-cy transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-d text-lg font-bold text-tx">Recent Projects</h2>
          <Link
            href="/dashboard/my-projects"
            className="inline-flex items-center gap-1 font-mo text-xs text-cy hover:underline"
          >
            <span>Manage all</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#040a12]/60 px-5 py-8 text-center">
            <p className="text-sm text-mut">
              You haven&apos;t added any projects yet.
            </p>
            <Link
              href="/dashboard/my-projects"
              className="mt-3 inline-flex items-center gap-1.5 font-mo text-xs text-cy hover:underline"
            >
              <span>Add your first project</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                href="/dashboard/my-projects"
                className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#040a12]/80 p-3.5 transition-colors hover:border-cy/40"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#06101a]">
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      unoptimized
                      sizes="48px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center text-mut">
                      <FolderGit2 size={16} />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-d text-sm font-bold text-tx group-hover:text-cy">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-mo text-[11px] text-mut">
                    {project.isFeatured ? "Featured" : "Standard"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
