"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Layers, Pencil, Users } from "lucide-react";
import { TeamFormModal } from "@/app/dashboard/teams/sections/components/TeamFormModal";
import { TeamMembersModal } from "@/app/dashboard/teams/sections/components/TeamMembersModal";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import { useMyTeams } from "@/hooks/queries/useTeams";
import type { TeamItem } from "@/types/team.types";
import { cn } from "@/utils/cn";

export function MyTeamsSection() {
  const { data: currentUser } = useCurrentUser();
  const { data: teams = [], isLoading } = useMyTeams();
  const [editingTeam, setEditingTeam] = useState<TeamItem | null>(null);
  const [membersTeam, setMembersTeam] = useState<TeamItem | null>(null);

  const isAdmin =
    currentUser?.role?.name === "SUPER_ADMIN" ||
    currentUser?.role?.name === "ADMIN";

  return (
    <div className="space-y-6">
      <p className="font-mo text-xs text-mut">
        {isLoading
          ? "Loading your teams..."
          : `${teams.length} ${teams.length === 1 ? "team" : "teams"}`}
      </p>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#06101a]"
            >
              <div className="h-44 w-full animate-pulse border-b border-white/10 bg-white/5" />
              <div className="p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="space-y-2">
                    <div className="h-6 w-40 animate-pulse rounded bg-white/10" />
                    <div className="h-3.5 w-56 animate-pulse rounded bg-white/5" />
                  </div>
                  <div className="h-5 w-16 animate-pulse rounded-full bg-white/10" />
                </div>
                <div className="mt-4 space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-12 animate-pulse rounded-xl bg-white/5"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : teams.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Layers size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            You are not in any team yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Once an admin or team lead adds you to a team, it will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {teams.map((team) => {
            const myMembership = team.memberships.find(
              (m) => m.userId === currentUser?.id,
            );

            return (
              <article
                key={team.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]"
              >
                <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
                  {team.coverImage ? (
                    <Image
                      src={team.coverImage}
                      alt={team.name}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                      <Layers size={28} />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <h2 className="font-d text-lg font-bold text-tx">
                        {team.name}
                      </h2>
                      {team.description ? (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-mut">
                          {team.description}
                        </p>
                      ) : null}
                      {myMembership?.joinedAt ? (
                        <p className="mt-2 inline-flex items-center gap-1 font-mo text-[11px] text-mut">
                          <Calendar size={11} />
                          <span>
                            Joined{" "}
                            {new Date(
                              myMembership.joinedAt,
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </p>
                      ) : null}
                    </div>

                  <div className="flex items-center gap-2">
                    {myMembership ? (
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold uppercase",
                          myMembership.position === "LEAD"
                            ? "border-cy/35 bg-cy/10 text-cy"
                            : "border-white/15 bg-white/5 text-mut",
                        )}
                      >
                        {myMembership.position}
                      </span>
                    ) : null}

                    {myMembership?.position === "LEAD" || isAdmin ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingTeam({
                              id: team.id,
                              name: team.name,
                              slug: team.id,
                              description: team.description ?? null,
                              coverImage: team.coverImage ?? null,
                              isActive: true,
                              createdAt: "",
                              updatedAt: "",
                            })
                          }
                          aria-label={`Edit ${team.name}`}
                          className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy/60 hover:text-cy"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMembersTeam({
                              id: team.id,
                              name: team.name,
                              slug: team.id,
                              description: null,
                              coverImage: null,
                              isActive: true,
                              createdAt: "",
                              updatedAt: "",
                            })
                          }
                          aria-label={`Manage members of ${team.name}`}
                          className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy/60 hover:text-cy"
                        >
                          <Users size={13} />
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 font-mo text-[11px] uppercase tracking-wider text-mut">
                    <Users size={12} className="text-cy" />
                    <span>Members ({team.memberships.length})</span>
                  </div>

                  <div className="space-y-2">
                    {team.memberships.map((member) => {
                      const username = member.user?.profile?.username;

                      return (
                        <div
                          key={member.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#040a12]/80 px-3.5 py-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {member.user?.image ? (
                              <Image
                                src={member.user.image}
                                alt={member.user.name}
                                width={32}
                                height={32}
                                unoptimized
                                className="h-8 w-8 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 font-mo text-xs text-cy">
                                {member.user?.name?.charAt(0)?.toUpperCase() ??
                                  "M"}
                              </div>
                            )}

                            <div className="min-w-0">
                              {username ? (
                                <Link
                                  href={`/members/${username}`}
                                  className="block truncate text-sm font-medium text-tx transition-colors hover:text-cy hover:underline"
                                >
                                  {member.user.name}
                                </Link>
                              ) : (
                                <p className="truncate text-sm font-medium text-tx">
                                  {member.user?.name ?? "Member"}
                                </p>
                              )}
                              <p className="truncate font-mo text-[11px] text-mut">
                                {member.user?.email}
                              </p>
                            </div>
                          </div>

                          <span
                            className={cn(
                              "shrink-0 rounded-full border px-2 py-0.5 font-mo text-[10px] font-medium uppercase",
                              member.position === "LEAD"
                                ? "border-cy/35 bg-cy/10 text-cy"
                                : "border-white/15 bg-white/5 text-mut",
                            )}
                          >
                            {member.position}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editingTeam ? (
        <TeamFormModal
          key={editingTeam.id}
          open={Boolean(editingTeam)}
          onClose={() => setEditingTeam(null)}
          team={editingTeam}
        />
      ) : null}

      <TeamMembersModal
        team={membersTeam}
        onClose={() => setMembersTeam(null)}
      />
    </div>
  );
}
