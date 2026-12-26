"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, LogOut, Shield, UserCheck } from "lucide-react";
import { ResetPasswordModal } from "@/components/shared/ResetPasswordModal";
import { toast } from "sonner";
import { useAxiosSecure } from "@/hooks/axios/useAxios";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import { authClient, signOut } from "@/lib/auth-client";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { changePasswordSchema } from "@/validation/auth.validation";

export function ChangePasswordSection() {
  const router = useRouter();
  const { data: currentUser, isLoading } = useCurrentUser();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [revokeOtherSessions, setRevokeOtherSessions] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isSigningOutAll, setIsSigningOutAll] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();

    const parsed = changePasswordSchema.safeParse({
      currentPassword,
      newPassword,
      confirmPassword,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid password input");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions,
      });

      if (error) {
        toast.error(error.message ?? "Failed to update password");
        return;
      }

      toast.success("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update password"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      toast.success("Logged out successfully");
      router.push("/login");
    } catch {
      toast.error("Failed to log out");
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleSignOutAll = async () => {
    setIsSigningOutAll(true);
    try {
      await authClient.revokeSessions();
      toast.success("Signed out from all devices");
      router.push("/login");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to sign out from all devices"));
    } finally {
      setIsSigningOutAll(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Change Password */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6 lg:col-span-7">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
            <KeyRound size={18} />
          </span>
          <div>
            <h2 className="font-d text-base font-bold text-tx">
              Change Password
            </h2>
            <p className="text-xs text-mut">
              Use a strong password with at least 6 characters.
            </p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full rounded-xl border border-white/10 bg-[#040a12] py-2.5 pr-10 pl-3.5 text-sm text-tx outline-none focus:border-cy/60"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label="Toggle current password visibility"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-mut hover:text-tx"
              >
                {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-white/10 bg-[#040a12] py-2.5 pr-10 pl-3.5 text-sm text-tx outline-none focus:border-cy/60"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label="Toggle new password visibility"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-mut hover:text-tx"
                >
                  {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mo text-xs text-mut">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full rounded-xl border border-white/10 bg-[#040a12] py-2.5 pr-10 pl-3.5 text-sm text-tx outline-none focus:border-cy/60"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-mut hover:text-tx"
                >
                  {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-mut">
            <input
              type="checkbox"
              checked={revokeOtherSessions}
              onChange={(e) => setRevokeOtherSessions(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-[#040a12] accent-cy"
            />
            <span>Sign out from all other active devices</span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? "Updating..." : "Update Password"}
            </button>

            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="cursor-pointer font-mo text-xs text-cy transition-opacity hover:opacity-80"
            >
              Forgot password?
            </button>
          </div>
        </form>
      </div>

      {/* Account & Session */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
              <UserCheck size={18} />
            </span>
            <div>
              <h2 className="font-d text-base font-bold text-tx">
                Account Overview
              </h2>
              <p className="text-xs text-mut">Your current account details.</p>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-4 space-y-3">
              <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-white/5" />
            </div>
          ) : (
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <dt className="font-mo text-mut">Name</dt>
                <dd className="font-medium text-tx">{currentUser?.name}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-mo text-mut">Email</dt>
                <dd className="font-medium text-tx">{currentUser?.email}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-mo text-mut">Role</dt>
                <dd className="rounded-full border border-cy/30 bg-cy/10 px-2.5 py-0.5 font-mo text-[11px] text-cy">
                  {currentUser?.role?.name}
                </dd>
              </div>
            </dl>
          )}

          <div className="mt-5 border-t border-white/10 pt-4">
            <Link
              href="/dashboard/profile"
              className="font-mo text-xs text-cy hover:underline"
            >
              Edit profile details →
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
              <Shield size={18} />
            </span>
            <div>
              <h2 className="font-d text-base font-bold text-tx">Session</h2>
              <p className="text-xs text-mut">
                Sign out of your current dashboard session.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut || isSigningOutAll}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-2.5 font-mo text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-50"
            >
              <LogOut size={14} />
              <span>{isSigningOut ? "Signing out..." : "Sign Out"}</span>
            </button>
            <button
              type="button"
              onClick={handleSignOutAll}
              disabled={isSigningOut || isSigningOutAll}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-red-500/50 bg-red-500/15 px-4 py-2.5 font-mo text-xs font-medium text-red-300 transition-colors hover:bg-red-500/25 disabled:opacity-50"
            >
              <LogOut size={14} />
              <span>
                {isSigningOutAll ? "Signing out..." : "Sign Out All Devices"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <ResetPasswordModal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        defaultEmail={currentUser?.email ?? ""}
      />
    </div>
  );
}
