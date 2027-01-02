"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Pause, Play, Search, Trash2, Users, X } from "lucide-react";
import {
  useAllUsers,
  useChangeUserRole,
  useChangeUserStatus,
  useCurrentUser,
  useDeleteUser,
} from "@/hooks/queries/useAuth";
import { cn } from "@/utils/cn";

export function AllMembersSection() {
  const { data: currentUser } = useCurrentUser();
  const { data: users = [], isLoading } = useAllUsers();
  const changeRoleMutation = useChangeUserRole();
  const changeStatusMutation = useChangeUserStatus();
  const deleteUserMutation = useDeleteUser();

  const [search, setSearch] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [pendingRoles, setPendingRoles] = useState<
    Record<string, "SUPER_ADMIN" | "ADMIN" | "MEMBER">
  >({});

  const isSuperAdmin = currentUser?.role?.name === "SUPER_ADMIN";

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full max-w-xs">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-mut"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search members..."
            className="w-full rounded-xl border border-white/10 bg-[#06101a] py-2 pr-3.5 pl-9 text-sm text-tx placeholder:text-mut focus:border-cy focus:outline-none"
          />
        </div>

        <p className="text-xs text-mut">
          {isLoading
            ? "Loading members..."
            : `${filteredUsers.length} ${filteredUsers.length === 1 ? "member" : "members"}`}
        </p>
      </div>

      {isLoading ? (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#06101a]/95">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/8 text-xs font-medium text-mut">
                <th className="px-5 py-3.5">Member</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {[1, 2, 3, 4].map((item) => (
                <tr key={item}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-white/10" />
                      <div className="space-y-1.5">
                        <div className="h-3.5 w-32 animate-pulse rounded bg-white/10" />
                        <div className="h-3 w-44 animate-pulse rounded bg-white/5" />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="h-7 w-24 animate-pulse rounded-lg bg-white/10" />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                      <div className="h-8 w-8 animate-pulse rounded-lg bg-white/10" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <Users size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">No members found</h3>
          <p className="mt-1 max-w-sm text-sm text-mut">
            Try adjusting your search query.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#06101a]/95">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/8 text-xs font-medium text-mut">
                <th className="px-5 py-3.5">Member</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-sm">
              {filteredUsers.map((member) => {
                const isSelf = member.id === currentUser?.id;
                const isSuspended = member.status === "SUSPENDED";

                return (
                  <tr
                    key={member.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#040a12]">
                          {member.image ? (
                            <Image
                              src={member.image}
                              alt={member.name}
                              fill
                              unoptimized
                              sizes="36px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center text-xs font-semibold text-cy">
                              {member.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <b className="block truncate font-semibold text-tx">
                            {member.name}
                          </b>
                          <span className="block truncate text-xs text-mut">
                            {member.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      {isSuperAdmin && !isSelf ? (
                        <div className="inline-flex items-center gap-1.5">
                          <select
                            value={pendingRoles[member.id] ?? member.role?.name}
                            onChange={(e) => {
                              const nextRole = e.target.value as
                                | "SUPER_ADMIN"
                                | "ADMIN"
                                | "MEMBER";
                              setPendingRoles((prev) => {
                                if (nextRole === member.role?.name) {
                                  const copy = { ...prev };
                                  delete copy[member.id];
                                  return copy;
                                }
                                return { ...prev, [member.id]: nextRole };
                              });
                            }}
                            disabled={changeRoleMutation.isPending}
                            className="rounded-lg border border-white/10 bg-[#040a12] px-3 py-1.5 text-xs font-medium text-tx focus:border-cy focus:outline-none cursor-pointer"
                          >
                            <option value="MEMBER">Member</option>
                            <option value="ADMIN">Admin</option>
                            <option value="SUPER_ADMIN">Super Admin</option>
                          </select>

                          {pendingRoles[member.id] ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  const role = pendingRoles[member.id];
                                  setPendingRoles((prev) => {
                                    const copy = { ...prev };
                                    delete copy[member.id];
                                    return copy;
                                  });
                                  changeRoleMutation.mutate({
                                    id: member.id,
                                    role,
                                  });
                                }}
                                title="Confirm role change"
                                aria-label="Confirm role change"
                                className="inline-grid h-7 w-7 place-items-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 transition-colors hover:bg-emerald-500/25 cursor-pointer"
                              >
                                <Check size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingRoles((prev) => {
                                    const copy = { ...prev };
                                    delete copy[member.id];
                                    return copy;
                                  })
                                }
                                title="Cancel role change"
                                aria-label="Cancel role change"
                                className="inline-grid h-7 w-7 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/50 hover:text-red-400 cursor-pointer"
                              >
                                <X size={13} />
                              </button>
                            </>
                          ) : null}
                        </div>
                      ) : (
                        <span
                          className={cn(
                            "inline-block rounded-full border px-3 py-1 text-xs font-semibold",
                            member.role?.name === "SUPER_ADMIN"
                              ? "border-amber-400/35 bg-amber-400/10 text-amber-300"
                              : member.role?.name === "ADMIN"
                                ? "border-cy/35 bg-cy/10 text-cy"
                                : "border-white/15 bg-white/5 text-mut",
                          )}
                        >
                          {member.role?.name === "SUPER_ADMIN"
                            ? "Super Admin"
                            : member.role?.name === "ADMIN"
                              ? "Admin"
                              : "Member"}
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-2 text-xs font-medium">
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            isSuspended ? "bg-red-400" : "bg-emerald-400",
                          )}
                        />
                        <span
                          className={
                            isSuspended ? "text-red-300" : "text-emerald-300"
                          }
                        >
                          {isSuspended ? "Suspended" : "Active"}
                        </span>
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      {isSelf ? (
                        <span className="text-xs text-mut">You</span>
                      ) : !isSuperAdmin &&
                        (member.role?.name === "SUPER_ADMIN" ||
                          member.role?.name === "ADMIN") ? (
                        <span className="text-xs text-mut">—</span>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              changeStatusMutation.mutate({
                                id: member.id,
                                status: isSuspended ? "ACTIVE" : "SUSPENDED",
                              })
                            }
                            disabled={changeStatusMutation.isPending}
                            title={
                              isSuspended ? "Activate member" : "Suspend member"
                            }
                            aria-label={
                              isSuspended ? "Activate member" : "Suspend member"
                            }
                            className="inline-grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-cy hover:text-cy cursor-pointer"
                          >
                            {isSuspended ? (
                              <Play size={13} />
                            ) : (
                              <Pause size={13} />
                            )}
                          </button>

                          {confirmDeleteId === member.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteUserMutation.mutate(member.id);
                                  setConfirmDeleteId(null);
                                }}
                                disabled={deleteUserMutation.isPending}
                                className="rounded-lg bg-red-500/90 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-500 cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg border border-white/10 px-2 py-1 text-xs text-mut hover:text-tx cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(member.id)}
                              title="Delete member"
                              aria-label={`Delete ${member.name}`}
                              className="inline-grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
