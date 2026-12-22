"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Calendar, Check, X } from "lucide-react";
import { PaginationBar } from "@/components/shared/PaginationBar";
import {
  useApproveAchievement,
  usePendingAchievements,
  useRejectAchievement,
} from "@/hooks/queries/useAchievements";

const ITEMS_PER_PAGE = 6;

export function PendingAchievementsSection() {
  const { data: achievements = [], isLoading } = usePendingAchievements();
  const approveMutation = useApproveAchievement();
  const rejectMutation = useRejectAchievement();

  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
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

  const handleRejectSubmit = (id: string) => {
    if (!reason.trim()) return;
    rejectMutation.mutate(
      { id, reasonForRejection: reason.trim() },
      {
        onSuccess: () => {
          setRejectingId(null);
          setReason("");
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <p className="font-mo text-xs text-mut">
        {isLoading
          ? "Loading pending achievements..."
          : `${achievements.length} pending ${achievements.length === 1 ? "achievement" : "achievements"}`}
      </p>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-2xl border border-white/10 bg-[#06101a]"
            />
          ))}
        </div>
      ) : achievements.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Award size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No pending achievements
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            All submitted achievements have been reviewed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginatedItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
            >
              <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {item.coverImage ? (
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-mut">
                    <Award size={26} />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-1 font-d text-base font-bold text-tx">
                  {item.title}
                </h3>
                {item.eventName ? (
                  <p className="mt-1 font-mo text-[11px] text-cy">
                    {item.eventName}
                  </p>
                ) : null}
                {item.description ? (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-mut">
                    {item.description}
                  </p>
                ) : null}

                <div className="mt-4 inline-flex items-center gap-1.5 font-mo text-[11px] text-mut">
                  <Calendar size={12} />
                  <span>
                    {item.date
                      ? new Date(item.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "No date"}
                  </span>
                </div>

                {rejectingId === item.id ? (
                  <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                    <input
                      type="text"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      maxLength={200}
                      placeholder="Reason for rejection (max 200 chars)"
                      className="w-full rounded-lg border border-white/10 bg-[#040a12] px-3 py-1.5 text-xs text-tx outline-none focus:border-red-500/50"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleRejectSubmit(item.id)}
                        disabled={rejectMutation.isPending || !reason.trim()}
                        className="flex-1 cursor-pointer rounded-lg bg-red-500/90 py-1.5 font-mo text-xs font-medium text-white hover:bg-red-500 disabled:opacity-50"
                      >
                        Submit Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRejectingId(null);
                          setReason("");
                        }}
                        className="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 font-mo text-xs text-mut hover:text-tx"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => approveMutation.mutate(item.id)}
                      disabled={approveMutation.isPending}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-2 font-mo text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/25 disabled:opacity-50"
                    >
                      <Check size={14} />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRejectingId(item.id)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-500/15 px-3 py-2 font-mo text-xs font-medium text-red-400 transition-colors hover:bg-red-500/25"
                    >
                      <X size={14} />
                      <span>Reject</span>
                    </button>
                  </div>
                )}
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
    </div>
  );
}
