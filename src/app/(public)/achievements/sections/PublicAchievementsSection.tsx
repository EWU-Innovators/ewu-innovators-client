"use client";

import { useState } from "react";
import { Award } from "lucide-react";
import { AchievementCard } from "@/app/(public)/sections/components/AchievementCard";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { PaginationBar } from "@/components/shared/PaginationBar";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { usePublishedAchievements } from "@/hooks/queries/useAchievements";
import { stripMarkdown } from "@/utils/stripMarkdown";

const ITEMS_PER_PAGE = 4;

export function PublicAchievementsSection() {
  const { scrollTo } = useLenisScroll();
  const { data: achievements = [], isLoading } = usePublishedAchievements();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(achievements.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = achievements.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    scrollTo(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Achievements."
        highlight="Achievements"
        subtitle="Contests, finals, and milestones from EWU Innovators."
      />

      {isLoading ? (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="relative h-[260px] animate-pulse overflow-hidden rounded-[22px] border border-white/10 bg-[#06101a] sm:h-[360px]"
            >
              <div className="flex items-center justify-between p-5">
                <div className="h-6 w-14 rounded-lg bg-white/10" />
                <div className="h-6 w-28 rounded-full bg-white/10" />
              </div>
              <div className="absolute inset-x-5 bottom-5 space-y-2">
                <div className="h-6 w-2/3 rounded bg-white/10" />
                <div className="h-4 w-full rounded bg-white/5" />
                <div className="h-4 w-4/5 rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      ) : achievements.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-20 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Award size={22} />
          </div>
          <h2 className="font-d text-lg font-bold text-tx">
            No achievements yet
          </h2>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Check back soon for new milestones and awards.
          </p>
        </div>
      ) : (
        <>
          <div className="ach-grid mt-10">
            {paginatedItems.map((item, index) => (
              <AchievementCard
                key={item.id}
                href={`/achievements/${item.slug}`}
                className="!col-span-1 !h-[260px] sm:!h-[360px]"
                item={{
                  year: String(
                    item.date
                      ? new Date(item.date).getFullYear()
                      : new Date(item.createdAt).getFullYear(),
                  ),
                  track: item.eventName || "Achievement",
                  title: item.title,
                  description: item.description
                    ? stripMarkdown(item.description)
                    : "",
                  image: item.coverImage || "/images/placeholder.png",
                  imageAlt: item.title,
                }}
                featured={(index + 1) % 3 === 0}
              />
            ))}
          </div>

          <PaginationBar
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={goToPage}
            className="mt-12"
          />
        </>
      )}
    </section>
  );
}
