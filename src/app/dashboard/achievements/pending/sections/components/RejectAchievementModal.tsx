"use client";

import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useRejectAchievement } from "@/hooks/queries/useAchievements";
import type { AchievementItem } from "@/types/achievement.types";

interface RejectAchievementModalProps {
  achievement: AchievementItem | null;
  onClose: () => void;
}

export function RejectAchievementModal({
  achievement,
  onClose,
}: RejectAchievementModalProps) {
  const rejectMutation = useRejectAchievement();
  const [reason, setReason] = useState("");

  if (!achievement) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;

    rejectMutation.mutate(
      { id: achievement.id, reasonForRejection: reason.trim() },
      {
        onSuccess: () => {
          setReason("");
          onClose();
        },
      },
    );
  };

  return (
    <div
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/15 bg-[#06101a] p-6 shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="font-d text-lg font-bold text-tx">
            Reject Achievement
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut hover:text-tx"
          >
            <X size={15} />
          </button>
        </div>

        <p className="mt-4 text-xs text-mut">
          Provide a reason for rejecting{" "}
          <span className="font-medium text-tx">{achievement.title}</span>.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <textarea
            rows={3}
            maxLength={200}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for rejection (max 200 characters)..."
            className="w-full rounded-xl border border-white/10 bg-[#040a12] px-3.5 py-2.5 text-sm text-tx outline-none focus:border-red-500/60"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-white/10 px-4 py-2 font-mo text-xs text-mut hover:text-tx"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={rejectMutation.isPending || !reason.trim()}
              className="cursor-pointer rounded-xl bg-red-500/90 px-4 py-2 font-mo text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50"
            >
              {rejectMutation.isPending ? "Rejecting..." : "Reject"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
