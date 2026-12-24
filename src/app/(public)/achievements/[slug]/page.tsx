import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Calendar } from "lucide-react";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import { getPublishedAchievementBySlug } from "@/services/achievement.server";

interface AchievementDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function AchievementDetailContent({
  params,
}: AchievementDetailPageProps) {
  const { slug } = await params;
  const achievement = await getPublishedAchievementBySlug(slug);

  if (!achievement) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/achievements"
          className="inline-flex items-center gap-2 font-mo text-xs text-mut transition-colors hover:text-cy"
        >
          <ArrowLeft size={14} />
          <span>Back to Achievements</span>
        </Link>

        <header className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            {achievement.eventName ? (
              <span className="rounded-full border border-cy/35 bg-cy/10 px-3 py-1 font-mo text-xs text-cy">
                {achievement.eventName}
              </span>
            ) : null}
            <div className="inline-flex items-center gap-1.5 font-mo text-xs text-mut">
              <Calendar size={13} className="text-cy" />
              <span>
                {achievement.date
                  ? new Date(achievement.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : new Date(achievement.createdAt).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
              </span>
            </div>
          </div>

          <h1 className="font-d text-3xl font-extrabold leading-tight tracking-tight text-tx sm:text-4xl lg:text-5xl">
            {achievement.title}
          </h1>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#06101a]">
          {achievement.coverImage ? (
            <Image
              src={achievement.coverImage}
              alt={achievement.title}
              width={1200}
              height={800}
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="h-auto w-full object-contain"
            />
          ) : (
            <div className="grid h-64 w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
              <Award size={44} />
            </div>
          )}
        </div>

        <div className="mt-10 rounded-3xl border border-white/8 bg-[#06101a]/60 p-6 sm:p-10">
          {achievement.description ? (
            <MarkdownRenderer content={achievement.description} />
          ) : (
            <p className="text-sm italic text-mut">No description provided.</p>
          )}
        </div>
      </div>
    </article>
  );
}

function AchievementDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <div className="mx-auto max-w-4xl animate-pulse">
        <div className="h-4 w-36 rounded bg-white/10" />
        <div className="mt-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-6 w-28 rounded-full bg-white/10" />
            <div className="h-4 w-24 rounded bg-white/10" />
          </div>
          <div className="h-10 w-3/4 rounded-xl bg-white/10 sm:h-12" />
        </div>
        <div className="mt-8 aspect-[16/9] w-full rounded-3xl border border-white/10 bg-white/5" />
        <div className="mt-10 space-y-3 rounded-3xl border border-white/8 bg-[#06101a]/60 p-6 sm:p-10">
          <div className="h-4 w-full rounded bg-white/10" />
          <div className="h-4 w-5/6 rounded bg-white/10" />
          <div className="h-4 w-4/5 rounded bg-white/10" />
          <div className="h-4 w-2/3 rounded bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function AchievementDetailPage({
  params,
}: AchievementDetailPageProps) {
  return (
    <Suspense fallback={<AchievementDetailSkeleton />}>
      <AchievementDetailContent params={params} />
    </Suspense>
  );
}
