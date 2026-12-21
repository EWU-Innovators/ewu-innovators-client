"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Mail, MailPlus, Trash2 } from "lucide-react";
import {
  useDeleteInvitation,
  useInvitations,
  useSendInvitation,
} from "@/hooks/queries/useAuth";
import { cn } from "@/utils/cn";
import { sendInvitationSchema } from "@/validation/auth.validation";

export function InviteMemberSection() {
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [now, setNow] = useState(0);

  useEffect(() => {
    setNow(Date.now());
  }, []);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [confirmDeleteEmail, setConfirmDeleteEmail] = useState<string | null>(
    null,
  );
  const inviteMutation = useSendInvitation();
  const deleteInvitationMutation = useDeleteInvitation();
  const { data: invitations = [], isLoading: isInvitationsLoading } =
    useInvitations();

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const parsed = sendInvitationSchema.safeParse({ email, designation });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    await inviteMutation.mutateAsync(parsed.data);
    setEmail("");
    setDesignation("");
  };

  return (
    <div className="space-y-8">
      <div className="max-w-xl rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 shadow-2xl sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder="member@example.com"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors.email
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors.email ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Designation *
            </label>
            <input
              type="text"
              maxLength={50}
              value={designation}
              onChange={(e) => {
                setDesignation(e.target.value);
                clearFieldError("designation");
              }}
              placeholder="e.g. Member, Core Developer, UI/UX Lead"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors.designation
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            {errors.designation ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.designation}
              </p>
            ) : null}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={inviteMutation.isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {inviteMutation.isPending ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <MailPlus size={14} />
              )}
              <span>Send Invitation</span>
            </button>
          </div>
        </form>
      </div>

      {/* Sent Invitations List */}
      <div className="rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 shadow-2xl sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-d text-lg font-bold text-tx">Sent Invitations</h2>
          <span className="font-mo text-xs text-mut">
            {isInvitationsLoading
              ? "Loading..."
              : `${invitations.length} total`}
          </span>
        </div>

        {isInvitationsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-14 animate-pulse rounded-2xl border border-white/10 bg-white/5"
              />
            ))}
          </div>
        ) : invitations.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#040a12]/60 px-4 py-10 text-center">
            <Mail size={20} className="mb-2 text-cy" />
            <p className="text-sm text-mut">No invitations sent yet.</p>
          </div>
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="space-y-3 md:hidden">
              {invitations.map((inv) => {
                const isExpired =
                  now > 0 &&
                  !inv.isUsed &&
                  new Date(inv.expiresAt).getTime() < now;
                const statusLabel = inv.isUsed
                  ? "ACCEPTED"
                  : isExpired
                    ? "EXPIRED"
                    : "PENDING";
                const badgeClass = inv.isUsed
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-400"
                  : isExpired
                    ? "border-red-500/35 bg-red-500/10 text-red-400"
                    : "border-amber-500/35 bg-amber-500/10 text-amber-300";

                return (
                  <div
                    key={inv.id}
                    className="rounded-2xl border border-white/10 bg-[#040a12]/80 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="min-w-0 truncate font-mo text-xs font-medium text-tx">
                        {inv.email}
                      </p>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold",
                          badgeClass,
                        )}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-cy/25 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] font-medium text-cy">
                        {inv.designation || "Member"}
                      </span>

                      {confirmDeleteEmail === inv.email ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              deleteInvitationMutation.mutate(inv.email);
                              setConfirmDeleteEmail(null);
                            }}
                            disabled={deleteInvitationMutation.isPending}
                            className="rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteEmail(null)}
                            className="rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteEmail(inv.email)}
                          aria-label={`Delete invitation for ${inv.email}`}
                          className="inline-grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mo text-[11px] text-mut">
                      <span>
                        Invited:{" "}
                        {new Date(inv.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>
                        Expires:{" "}
                        {new Date(inv.expiresAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View */}
            <div className="hidden overflow-x-auto rounded-2xl border border-white/10 bg-[#040a12]/80 md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 font-mo text-[11px] text-mut uppercase">
                    <th className="px-4 py-3 font-medium">Email</th>
                    <th className="px-4 py-3 font-medium">Designation</th>
                    <th className="px-4 py-3 font-medium">Invited</th>
                    <th className="px-4 py-3 font-medium">Expires</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-xs">
                  {invitations.map((inv) => {
                    const isExpired =
                      now > 0 &&
                      !inv.isUsed &&
                      new Date(inv.expiresAt).getTime() < now;
                    const statusLabel = inv.isUsed
                      ? "ACCEPTED"
                      : isExpired
                        ? "EXPIRED"
                        : "PENDING";
                    const badgeClass = inv.isUsed
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-400"
                      : isExpired
                        ? "border-red-500/35 bg-red-500/10 text-red-400"
                        : "border-amber-500/35 bg-amber-500/10 text-amber-300";

                    return (
                      <tr
                        key={inv.id}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-4 py-3.5 font-mo font-medium text-tx">
                          {inv.email}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-block rounded-full border border-cy/25 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] font-medium text-cy">
                            {inv.designation || "Member"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-mo text-[11px] text-mut">
                          {new Date(inv.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-4 py-3.5 font-mo text-[11px] text-mut">
                          {new Date(inv.expiresAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              "inline-block rounded-full border px-2.5 py-0.5 font-mo text-[10px] font-semibold",
                              badgeClass,
                            )}
                          >
                            {statusLabel}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {confirmDeleteEmail === inv.email ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteInvitationMutation.mutate(inv.email);
                                  setConfirmDeleteEmail(null);
                                }}
                                disabled={deleteInvitationMutation.isPending}
                                className="rounded-lg bg-red-500/90 px-2.5 py-1 font-mo text-[11px] font-medium text-white hover:bg-red-500 cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteEmail(null)}
                                className="rounded-lg border border-white/10 px-2 py-1 font-mo text-[11px] text-mut hover:text-tx cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteEmail(inv.email)}
                              aria-label={`Delete invitation for ${inv.email}`}
                              className="inline-grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-mut transition-colors hover:border-red-500/60 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
