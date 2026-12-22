"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import { TeamShowcaseFormModal } from "@/app/dashboard/team-showcase/sections/components/TeamShowcaseFormModal";
import {
  useDeleteTeamShowcase,
  useTeamShowcaseList,
} from "@/hooks/queries/useTeamShowcase";
import type { TeamShowcaseItem } from "@/types/team-showcase.types";

export function TeamShowcaseSection() {
  const { data: members = [], isLoading } = useTeamShowcaseList();
  const deleteMutation = useDeleteTeamShowcase();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TeamShowcaseItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const nextOrder =
    members.length > 0
      ? Math.max(...members.map((m) => m.displayOrder)) + 1
      : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading showcase members..."
            : `${members.length} ${members.length === 1 ? "member" : "members"}`}
        </p>
        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Member</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
            >
              <div className="aspect-[3/4] w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3.5 w-1/2 animate-pulse rounded bg-white/5" />
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    <div className="h-7 w-7 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-7 w-7 animate-pulse rounded-lg bg-white/10" />
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-7 w-7 animate-pulse rounded-lg bg-white/10" />
                    <div className="h-7 w-7 animate-pulse rounded-lg bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : members.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Star size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No showcase members yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Add featured members to display them in the public Team Showcase
            section.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <article
              key={member.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                <Image
                  src={member.image}
                  alt={member.profile.fullName}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#040a12]/80 px-2.5 py-0.5 font-mo text-[11px] font-semibold text-cy backdrop-blur-md">
                  #{member.displayOrder}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <Link
                  href={`/members/${member.profile.username}`}
                  className="font-d text-lg font-bold text-tx hover:text-cy"
                >
                  {member.profile.fullName}
                </Link>
                <p className="mt-0.5 font-mo text-xs text-mut">
                  {member.profile.designation || "Member"}
                </p>

                <div className="mt-auto flex items-center justify-end gap-1.5 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(member);
                      setModalOpen(true);
                    }}
                    aria-label={`Edit ${member.profile.fullName}`}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                  >
                    <Pencil size={13} />
                  </button>

                  {confirmDeleteId === member.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          deleteMutation.mutate(member.id);
                          setConfirmDeleteId(null);
                        }}
                        disabled={deleteMutation.isPending}
                        className="rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(member.id)}
                      aria-label={`Delete ${member.profile.fullName}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <TeamShowcaseFormModal
        open={modalOpen}
        item={editingItem}
        nextOrder={nextOrder}
        existingProfileIds={members.map((m) => m.profileId)}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
