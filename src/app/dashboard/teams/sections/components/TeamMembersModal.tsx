"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Loader2, Trash2, UserPlus, Users, X } from "lucide-react";
import { useAllUsers, useCurrentUser } from "@/hooks/queries/useAuth";
import {
  useAddTeamMember,
  useRemoveTeamMember,
  useTeamMembers,
  useUpdateTeamMemberPosition,
} from "@/hooks/queries/useTeams";
import type { TeamItem, TeamPosition } from "@/types/team.types";

interface TeamMembersModalProps {
  team: TeamItem | null;
  onClose: () => void;
}

export function TeamMembersModal({ team, onClose }: TeamMembersModalProps) {
  if (!team) return null;

  return (
    <TeamMembersModalContent key={team.id} team={team} onClose={onClose} />
  );
}

function TeamMembersModalContent({
  team,
  onClose,
}: {
  team: TeamItem;
  onClose: () => void;
}) {
  const { data: currentUser } = useCurrentUser();
  const { data: members = [], isLoading } = useTeamMembers(team.id);
  const { data: allUsers = [] } = useAllUsers();
  const addMemberMutation = useAddTeamMember(team.id);
  const updatePositionMutation = useUpdateTeamMemberPosition(team.id);
  const removeMemberMutation = useRemoveTeamMember(team.id);

  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedPosition, setSelectedPosition] =
    useState<TeamPosition>("MEMBER");
  const [pendingPositions, setPendingPositions] = useState<
    Record<string, TeamPosition>
  >({});

  const existingUserIds = new Set(members.map((m) => m.userId));
  const availableUsers = allUsers.filter((u) => !existingUserIds.has(u.id));

  const handleAddMember = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedUserId) return;

    await addMemberMutation.mutateAsync({
      userId: selectedUserId,
      position: selectedPosition,
    });
    setSelectedUserId("");
    setSelectedPosition("MEMBER");
  };

  return (
    <div
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-d text-xl font-bold text-tx">
                {team.name} — Members
              </h2>
              <p className="mt-0.5 text-xs text-mut">
                Add, remove, or assign team leads.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-mut transition-colors hover:border-white/25 hover:text-tx cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <form
            onSubmit={handleAddMember}
            className="mb-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/10 bg-[#040a12]/80 p-3.5"
          >
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="min-w-[180px] flex-1 rounded-xl border border-white/10 bg-[#06101a] px-3 py-2 text-xs text-tx focus:border-cy focus:outline-none"
            >
              <option value="">Select a member to add...</option>
              {availableUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>

            <select
              value={selectedPosition}
              onChange={(e) =>
                setSelectedPosition(e.target.value as TeamPosition)
              }
              className="rounded-xl border border-white/10 bg-[#06101a] px-3 py-2 text-xs text-tx focus:border-cy focus:outline-none"
            >
              <option value="MEMBER">Member</option>
              <option value="LEAD">Lead</option>
            </select>

            <button
              type="submit"
              disabled={!selectedUserId || addMemberMutation.isPending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cy px-3.5 py-2 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {addMemberMutation.isPending ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <UserPlus size={13} />
              )}
              <span>Add</span>
            </button>
          </form>

          {isLoading ? (
            <div className="space-y-2.5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : members.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#040a12]/60 px-4 py-10 text-center">
              <Users size={20} className="mb-2 text-cy" />
              <p className="text-sm text-mut">No members in this team yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10 bg-[#040a12]/80">
              {members.map((member) => {
                const isSelf = member.userId === currentUser?.id;
                const isAdmin =
                  currentUser?.role?.name === "SUPER_ADMIN" ||
                  currentUser?.role?.name === "ADMIN";
                const canModify = !isSelf || isAdmin;

                return (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-tx">
                      {member.user.name}
                    </p>
                    <p className="truncate text-xs text-mut">
                      {member.user.email}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {canModify ? (
                      <>
                        <select
                          value={
                            pendingPositions[member.userId] ?? member.position
                          }
                          onChange={(e) => {
                            const nextPos = e.target.value as TeamPosition;
                            setPendingPositions((prev) => ({
                              ...prev,
                              [member.userId]: nextPos,
                            }));
                          }}
                          className="rounded-lg border border-white/10 bg-[#06101a] px-2.5 py-1 text-xs font-medium text-tx focus:border-cy focus:outline-none cursor-pointer"
                        >
                          <option value="MEMBER">Member</option>
                          <option value="LEAD">Lead</option>
                        </select>

                        {pendingPositions[member.userId] &&
                        pendingPositions[member.userId] !== member.position ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const nextPos = pendingPositions[member.userId];
                                if (!nextPos) return;
                                updatePositionMutation.mutate(
                                  { userId: member.userId, position: nextPos },
                                  {
                                    onSuccess: () => {
                                      setPendingPositions((prev) => {
                                        const copy = { ...prev };
                                        delete copy[member.userId];
                                        return copy;
                                      });
                                    },
                                  },
                                );
                              }}
                              disabled={updatePositionMutation.isPending}
                              aria-label="Confirm position change"
                              className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 transition-colors hover:bg-emerald-500/25 disabled:opacity-50"
                            >
                              <Check size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPendingPositions((prev) => {
                                  const copy = { ...prev };
                                  delete copy[member.userId];
                                  return copy;
                                })
                              }
                              aria-label="Cancel position change"
                              className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-red-500/40 bg-red-500/15 text-red-400 transition-colors hover:bg-red-500/25"
                            >
                              <X size={13} />
                            </button>
                          </>
                        ) : null}

                        <button
                          type="button"
                          onClick={() =>
                            removeMemberMutation.mutate(member.userId)
                          }
                          aria-label={`Remove ${member.user.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </>
                    ) : (
                      <span className="rounded-full border border-cy/35 bg-cy/10 px-2.5 py-0.5 font-mo text-[10px] font-semibold uppercase text-cy">
                        {member.position} (You)
                      </span>
                    )}
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
