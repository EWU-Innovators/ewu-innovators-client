import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileHeroSection } from "@/app/(public)/members/[username]/sections/ProfileHeroSection";
import { ProfileSkillsSection } from "@/app/(public)/members/[username]/sections/ProfileSkillsSection";
import { ProfileTabsSection } from "@/app/(public)/members/[username]/sections/ProfileTabsSection";
import { getPublicProfileByUsername } from "@/services/profile.server";

interface MemberProfilePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: MemberProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const profile = await getPublicProfileByUsername(username);

  if (!profile) {
    return { title: "Member Not Found | EWU Innovators" };
  }

  return {
    title: `${profile.fullName} | EWU Innovators`,
    description:
      profile.bio ??
      `${profile.designation} at EWU Innovators (@${profile.username})`,
  };
}

function ProfileSkeleton() {
  return (
    <div className="flex flex-col gap-10 pt-16 pb-20 sm:pt-20">
      <div className="px-0 sm:px-[var(--pad)]">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="aspect-4/1 w-full rounded-none border-x-0 border-t border-b-0 border-white/10 bg-white/5 sm:rounded-t-3xl sm:border-x" />
          <div className="rounded-none border-x-0 border-b border-t-0 border-white/10 bg-[#06101a]/95 px-5 pt-2 pb-9 sm:rounded-b-3xl sm:border-x sm:px-8 sm:pt-3 sm:pb-11">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
                <div className="mx-auto -mt-20 h-32 w-32 shrink-0 rounded-full border-4 border-[#06101a] bg-white/10 sm:mx-0 sm:self-start sm:-mt-18 sm:h-40 sm:w-40" />
                <div className="min-w-0 space-y-2.5 pb-1">
                  <div className="mx-auto h-8 w-52 rounded-lg bg-white/10 sm:mx-0 sm:h-9 sm:w-64" />
                  <div className="mx-auto h-4 w-40 rounded bg-white/10 sm:mx-0" />
                  <div className="mx-auto h-4 w-72 max-w-full rounded bg-white/5 sm:mx-0 sm:w-96" />
                </div>
              </div>
              <div className="flex justify-center gap-2 sm:justify-end sm:pb-2">
                <div className="h-7 w-20 rounded-full bg-white/10" />
                <div className="h-7 w-24 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function ProfileContent({ params }: MemberProfilePageProps) {
  const { username } = await params;
  const profile = await getPublicProfileByUsername(username);

  if (!profile) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-12 pt-16 pb-20 sm:pt-20">
      <ProfileHeroSection profile={profile} />
      <ProfileSkillsSection skills={profile?.skills ?? []} />
      <ProfileTabsSection
        projects={profile.user.memberProjects}
        posts={profile.user.posts}
        achievements={profile.user.achievements ?? []}
        authorName={profile.fullName}
        username={profile.username}
      />
    </div>
  );
}

export default function MemberProfilePage({ params }: MemberProfilePageProps) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-tx bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px]">
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileContent params={params} />
      </Suspense>
    </div>
  );
}
