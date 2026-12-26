"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Check, Copy, ShieldCheck, User } from "lucide-react";
import { EmailVerificationForm } from "@/components/shared/EmailVerificationForm";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import { useSession } from "@/lib/auth-client";

function CopyableValue({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mt-1 flex items-center justify-between gap-2">
      <span className="truncate font-mo text-xs text-tx">{value}</span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy value"
        className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-md border border-white/10 bg-white/5 text-mut transition-colors hover:border-cy/50 hover:text-cy"
      >
        {copied ? (
          <Check size={12} className="text-emerald-400" />
        ) : (
          <Copy size={12} />
        )}
      </button>
    </div>
  );
}

export function AccountInfoSection() {
  const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();
  const { data: sessionData, isPending: isSessionLoading } = useSession();
  console.log(sessionData?.session);

  const { data: publicIp } = useQuery({
    queryKey: ["public-ip"],
    enabled: !isSessionLoading && !sessionData?.session?.ipAddress,
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const res = await axios.get<{ ip?: string }>(
        "https://api.ipify.org?format=json",
      );
      return res.data?.ip ?? null;
    },
  });

  const isLoading = isUserLoading || isSessionLoading;

  const formatDate = (value?: string | Date | null) => {
    if (!value) return "—";
    return new Date(value).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const userId = sessionData?.user?.id ?? currentUser?.id ?? "—";
  const sessionId = sessionData?.session?.id ?? "—";

  return (
    <div className="space-y-6">
      {!isLoading &&
      sessionData?.user?.email &&
      !sessionData.user.emailVerified ? (
        <div className="rounded-3xl border border-cy/30 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
          <EmailVerificationForm
            email={sessionData.user.email}
            title="Email Verification Required"
            subtitle={`Your email (${sessionData.user.email}) is not verified yet. Send an OTP to verify your account.`}
            onVerified={() => {
              window.location.reload();
            }}
          />
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* User Details */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
              <User size={18} />
            </span>
            <div>
              <h2 className="font-d text-base font-bold text-tx">
                User Details
              </h2>
              <p className="text-xs text-mut">Identity & role information.</p>
            </div>
          </div>
          <Link
            href="/dashboard/profile"
            className="font-mo text-xs text-cy hover:underline"
          >
            Edit profile →
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-2xl border border-white/8 bg-white/5"
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3 sm:col-span-2">
              <p className="font-mo text-[11px] text-mut">User ID</p>
              <CopyableValue value={userId} />
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Name</p>
              <p className="mt-1 truncate text-sm font-medium text-tx">
                {sessionData?.user?.name ?? currentUser?.name ?? "—"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Email</p>
              <p className="mt-1 truncate text-sm font-medium text-tx">
                {sessionData?.user?.email ?? currentUser?.email ?? "—"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Role</p>
              <span className="mt-1.5 inline-block rounded-full border border-cy/30 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] text-cy">
                {currentUser?.role?.name ?? "—"}
              </span>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Email Status</p>
              <span
                className={
                  sessionData?.user?.emailVerified
                    ? "mt-1.5 inline-block rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mo text-[11px] text-emerald-400"
                    : "mt-1.5 inline-block rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mo text-[11px] text-amber-300"
                }
              >
                {sessionData?.user?.emailVerified ? "Verified" : "Unverified"}
              </span>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3 sm:col-span-2">
              <p className="font-mo text-[11px] text-mut">Account Created</p>
              <p className="mt-1 font-mo text-xs text-tx">
                {formatDate(
                  sessionData?.user?.createdAt ?? currentUser?.createdAt,
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Session Details */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
            <ShieldCheck size={18} />
          </span>
          <div>
            <h2 className="font-d text-base font-bold text-tx">
              Active Session
            </h2>
            <p className="text-xs text-mut">
              Current authentication session metadata.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-2xl border border-white/8 bg-white/5"
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3 sm:col-span-2">
              <p className="font-mo text-[11px] text-mut">Session ID</p>
              <CopyableValue value={sessionId} />
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Started At</p>
              <p className="mt-1 font-mo text-xs text-tx">
                {formatDate(sessionData?.session?.createdAt)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3">
              <p className="font-mo text-[11px] text-mut">Expires At</p>
              <p className="mt-1 font-mo text-xs text-tx">
                {formatDate(sessionData?.session?.expiresAt)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3 sm:col-span-2">
              <p className="font-mo text-[11px] text-mut">IP Address</p>
              <p className="mt-1 font-mo text-xs text-cy">
                {sessionData?.session?.ipAddress || publicIp || "—"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#040a12]/80 px-4 py-3 sm:col-span-2">
              <p className="font-mo text-[11px] text-mut">User Agent</p>
              <p className="mt-1 break-all font-mo text-[11px] leading-relaxed text-mut">
                {sessionData?.session?.userAgent ?? "—"}
              </p>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
