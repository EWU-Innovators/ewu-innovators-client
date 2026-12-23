"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Calendar, Pencil, Plus, Trash2 } from "lucide-react";
import { AchievementFormModal } from "@/app/dashboard/achievements/sections/components/AchievementFormModal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import {
  useDeleteAchievement,
  usePublishedAchievements,
} from "@/hooks/queries/useAchievements";
import type {
  AchievementItem,
  AchievementStatus,
} from "@/types/achievement.types";
import { cn } from "@/utils/cn";
import { stripMarkdown } from "@/utils/stripMarkdown";

const STATUS_BADGE: Record<AchievementStatus, string> = {
  PUBLISHED: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  PENDING: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  REJECTED: "border-red-500/35 bg-red-500/10 text-red-400",
};

const ITEMS_PER_PAGE = 6;

export function AllAchievementsSection() {
  const { data: achievements = [], isLoading } = usePublishedAchievements();
  const deleteMutation = useDeleteAchievement();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AchievementItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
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

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item: AchievementItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading achievements..."
            : `${achievements.length} ${achievements.length === 1 ? "achievement" : "achievements"}`}
        </p>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
        >
          <Plus size={15} />
          <span>New Achievement</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="relative h-[260px] animate-pulse overflow-hidden rounded-[22px] border border-white/10 bg-[#06101a] sm:h-[360px]"
            >
              <div className="flex items-center justify-between p-5">
                <div className="h-6 w-14 rounded-lg bg-white/10" />
                <div className="h-6 w-32 rounded-full bg-white/10" />
              </div>
              <div className="absolute inset-x-5 bottom-5 space-y-2">
                <div className="h-6 w-2/3 rounded bg-white/10" />
                <div className="h-4 w-full rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      ) : achievements.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Award size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No achievements yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Create your first achievement to showcase club milestones.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {paginatedItems.map((item) => (
            <article
              key={item.id}
              className="ach-card group !col-span-1 !h-[260px] sm:!h-[360px]"
            >
              {item.coverImage ? (
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="ach-card-img"
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                  <Award size={36} />
                </div>
              )}

              <div className="ach-card-scrim" aria-hidden="true" />

              <div className="ach-card-badges">
                <span className="ach-card-year">
                  {item.date
                    ? new Date(item.date).getFullYear()
                    : new Date(item.createdAt).getFullYear()}
                </span>
                {item.eventName ? (
                  <span className="ach-card-track max-w-[180px] truncate !border-cy/40 !bg-[#06101a]">
                    {item.eventName}
                  </span>
                ) : null}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    aria-label={`Edit ${item.title}`}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/15 bg-black/50 text-tx backdrop-blur-md transition-colors hover:border-cy/60 hover:text-cy"
                  >
                    <Pencil size={13} />
                  </button>

                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 p-1 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={() => {
                          deleteMutation.mutate(item.id);
                          setConfirmDeleteId(null);
                        }}
                        disabled={deleteMutation.isPending}
                        className="cursor-pointer rounded-md bg-red-500/90 px-2 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="cursor-pointer rounded-md px-2 py-1 font-mo text-[11px] text-mut hover:text-tx"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/15 bg-black/50 text-tx backdrop-blur-md transition-colors hover:border-red-500/60 hover:text-red-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>

              <div className="ach-card-overlay">
                <h4>{item.title}</h4>
                {item.description ? (
                  <p className="line-clamp-2">{stripMarkdown(item.description)}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}

      {!isLoading && achievements.length > 0 ? (
        <PaginationBar
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      ) : null}

      {modalOpen ? (
        <AchievementFormModal
          key={editingItem?.id ?? "new"}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          achievement={editingItem}
        />
      ) : null}
    </div>
  );
}
