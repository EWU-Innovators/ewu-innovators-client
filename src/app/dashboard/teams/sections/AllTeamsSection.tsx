"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers, Pencil, Plus, Trash2, Users } from "lucide-react";
import { TeamFormModal } from "@/app/dashboard/teams/sections/components/TeamFormModal";
import { TeamMembersModal } from "@/app/dashboard/teams/sections/components/TeamMembersModal";
import { useDeleteTeam, useTeams } from "@/hooks/queries/useTeams";
import type { TeamItem } from "@/types/team.types";
import { cn } from "@/utils/cn";

export function AllTeamsSection() {
  const { data: teams = [], isLoading } = useTeams();
  const deleteTeamMutation = useDeleteTeam();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<TeamItem | null>(null);
  const [membersTeam, setMembersTeam] = useState<TeamItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading teams..."
            : `${teams.length} ${teams.length === 1 ? "team" : "teams"}`}
        </p>
        <button
          type="button"
          onClick={() => {
            setEditingTeam(null);
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 cursor-pointer"
        >
          <Plus size={15} />
          <span>Create Team</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
            >
              <div className="h-40 w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-white/5" />
                <div className="mt-1.5 h-3.5 w-4/5 animate-pulse rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      ) : teams.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Layers size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">No teams yet</h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Create your first club track or team to start assigning members.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <article
              key={team.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
            >
              <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                {team.coverImage ? (
                  <Image
                    src={team.coverImage}
                    alt={team.name}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                    <Layers size={26} />
                  </div>
                )}

                <span
                  className={cn(
                    "absolute top-3 right-3 rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold backdrop-blur-md",
                    team.isActive
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-400"
                      : "border-white/15 bg-[#040a12]/80 text-mut",
                  )}
                >
                  {team.isActive ? "ACTIVE" : "INACTIVE"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-d text-lg font-bold text-tx">
                  {team.name}
                </h3>
                {team.description ? (
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#9cb3cb]">
                    {team.description}
                  </p>
                ) : null}

                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setMembersTeam(team)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mo text-[11px] font-medium text-tx transition-colors hover:border-cy hover:text-cy cursor-pointer"
                  >
                    <Users size={12} />
                    <span>Members</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTeam(team);
                        setFormOpen(true);
                      }}
                      aria-label={`Edit ${team.name}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                    >
                      <Pencil size={13} />
                    </button>

                    {confirmDeleteId === team.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteTeamMutation.mutate(team.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={deleteTeamMutation.isPending}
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
                        onClick={() => setConfirmDeleteId(team.id)}
                        aria-label={`Delete ${team.name}`}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <TeamFormModal
        open={formOpen}
        team={editingTeam}
        onClose={() => setFormOpen(false)}
      />

      <TeamMembersModal
        team={membersTeam}
        onClose={() => setMembersTeam(null)}
      />
    </div>
  );
}
