"use client";

import Image from "next/image";
import { Award, Calendar, X } from "lucide-react";
import type { AchievementItem } from "@/types/achievement.types";

interface AchievementPreviewModalProps {
  achievement: AchievementItem | null;
  onClose: () => void;
}

export function AchievementPreviewModal({
  achievement,
  onClose,
}: AchievementPreviewModalProps) {
  if (!achievement) return null;

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
          {achievement.coverImage ? (
            <Image
              src={achievement.coverImage}
              alt={achievement.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
              <Award size={36} />
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 grid h-8 w-8 cursor-pointer place-items-center rounded-xl border border-white/15 bg-black/60 text-tx backdrop-blur-md transition-colors hover:text-cy"
          >
            <X size={15} />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2">
            {achievement.eventName ? (
              <span className="rounded-full border border-cy/35 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] text-cy">
                {achievement.eventName}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 font-mo text-[11px] text-mut">
              <Calendar size={12} />
              {achievement.date
                ? new Date(achievement.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "No date"}
            </span>
          </div>

          <h2 className="font-d text-xl font-bold text-tx">
            {achievement.title}
          </h2>

          {achievement.description ? (
            <p className="whitespace-pre-line text-sm leading-relaxed text-mut">
              {achievement.description}
            </p>
          ) : (
            <p className="text-sm italic text-mut/70">
              No description provided.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
