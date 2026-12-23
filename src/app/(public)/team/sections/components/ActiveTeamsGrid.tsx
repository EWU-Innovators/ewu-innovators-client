"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Users, X } from "lucide-react";
import { useTeamMembers } from "@/hooks/queries/useTeams";
import type { PublicTeamItem } from "@/services/team.server";
import { cn } from "@/utils/cn";

interface ActiveTeamsGridProps {
  teams: PublicTeamItem[];
}

export function ActiveTeamsGrid({ teams }: ActiveTeamsGridProps) {
  const [selectedTeam, setSelectedTeam] = useState<PublicTeamItem | null>(null);
  const { data: members = [], isLoading: isMembersLoading } = useTeamMembers(
    selectedTeam?.id ?? null,
  );

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <article
            key={team.id}
            onClick={() => setSelectedTeam(team)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] transition-all duration-300 hover:border-cy/40 hover:shadow-[0_12px_36px_-12px_rgba(var(--cy-rgb),0.18)]"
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
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-d text-lg font-bold text-tx transition-colors group-hover:text-cy">
                {team.name}
              </h3>
              {team.description ? (
                <p className="mt-1.5 line-clamp-3 text-sm text-[#9cb3cb]">
                  {team.description}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {selectedTeam ? (
        <div
          data-lenis-prevent
          onClick={() => setSelectedTeam(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#06101a] shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="relative w-full overflow-hidden border-b border-white/10 bg-[#040a12]">
              {selectedTeam.coverImage ? (
                <Image
                  src={selectedTeam.coverImage}
                  alt={selectedTeam.name}
                  width={1200}
                  height={600}
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="h-auto max-h-64 w-full object-cover"
                />
              ) : (
                <div className="grid h-44 w-full place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(var(--cy-rgb),0.2),transparent_65%)] text-mut">
                  <Layers size={36} />
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedTeam(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 grid h-8 w-8 cursor-pointer place-items-center rounded-xl border border-white/15 bg-black/60 text-tx backdrop-blur-md transition-colors hover:text-cy"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h2 className="font-d text-xl font-bold text-tx">
                  {selectedTeam.name}
                </h2>
                {selectedTeam.description ? (
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#9cb3cb]">
                    {selectedTeam.description}
                  </p>
                ) : null}
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="mb-3 flex items-center gap-2">
                  <Users size={15} className="text-cy" />
                  <h3 className="font-mo text-xs font-semibold uppercase tracking-wider text-tx">
                    Team Members ({members.length})
                  </h3>
                </div>

                {isMembersLoading ? (
                  <div className="space-y-2.5">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-12 animate-pulse rounded-xl border border-white/8 bg-white/5"
                      />
                    ))}
                  </div>
                ) : members.length === 0 ? (
                  <p className="text-xs italic text-mut">
                    No members assigned to this team yet.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {members.map((member) => (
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
                            {(
                              member.user as {
                                profile?: { username?: string | null } | null;
                              }
                            )?.profile?.username ? (
                              <Link
                                href={`/members/${
                                  (
                                    member.user as {
                                      profile?: { username?: string | null };
                                    }
                                  ).profile!.username
                                }`}
                                className="block truncate text-sm font-medium text-tx transition-colors hover:text-cy hover:underline"
                              >
                                {member.user?.name ?? "Member"}
                              </Link>
                            ) : (
                              <p className="truncate text-sm font-medium text-tx">
                                {member.user?.name ?? "Member"}
                              </p>
                            )}
                          </div>
                        </div>

                        <span
                          className={cn(
                            "shrink-0 rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-medium uppercase",
                            member.position === "LEAD"
                              ? "border-cy/35 bg-cy/10 text-cy"
                              : "border-white/15 bg-white/5 text-mut",
                          )}
                        >
                          {member.position}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
