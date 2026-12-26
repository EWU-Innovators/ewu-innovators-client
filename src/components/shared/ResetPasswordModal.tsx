"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import OtpInput from "react-otp-input";
import {
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

interface ResetPasswordModalProps {
  open: boolean;
  onClose: () => void;
  defaultEmail?: string;
  onSuccess?: () => void;
}

export function ResetPasswordModal({
  open,
  onClose,
  defaultEmail = "",
  onSuccess,
}: ResetPasswordModalProps) {
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState(defaultEmail);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (defaultEmail) {
      setEmail(defaultEmail);
    }
  }, [defaultEmail]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  if (!open) return null;

  const handleSendOtp = async (event?: FormEvent) => {
    event?.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      toast.error("Please enter your email address");
      return;
    }
    if (isSending || cooldown > 0) return;

    setIsSending(true);
    try {
      const { error } = await authClient.emailOtp.requestPasswordReset({
        email: trimmedEmail,
      });
      if (error) {
        toast.error(error.message || "Failed to send reset code");
        return;
      }
      setStep("reset");
      setCooldown(60);
      toast.success("Password reset code sent to your email");
    } catch {
      toast.error("Failed to send reset code");
    } finally {
      setIsSending(false);
    }
  };

  const handleResetPassword = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedOtp = otp.trim();
    if (trimmedOtp.length < 6) {
      toast.error("Please enter the 6-digit verification code");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsResetting(true);
    try {
      const { error } = await authClient.emailOtp.resetPassword({
        email: email.trim(),
        otp: trimmedOtp,
        password,
      });
      if (error) {
        toast.error(error.message || "Invalid or expired reset code");
        return;
      }
      toast.success("Password reset successfully");
      setStep("email");
      setOtp("");
      setPassword("");
      setConfirmPassword("");
      onSuccess?.();
      onClose();
    } catch {
      toast.error("Failed to reset password");
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-cy/30 bg-gradient-to-b from-[#081320] to-[#050d16] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/5 text-mut transition-colors hover:border-cy/40 hover:text-tx"
        >
          <X size={16} />
        </button>

        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
            <KeyRound size={18} />
          </span>
          <div>
            <h3 className="font-d text-lg font-bold text-tx">
              Reset Password
            </h3>
            <p className="text-xs text-mut">
              {step === "email"
                ? "Enter your email to receive a 6-digit reset code."
                : `Enter the code sent to ${email}`}
            </p>
          </div>
        </div>

        {step === "email" ? (
          <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reset-email"
                className="mb-1.5 block font-mo text-xs text-mut"
              >
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/15 bg-[#040a12] px-4 py-2.5 text-sm text-tx outline-none transition-colors placeholder:text-mut/50 focus:border-cy"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {isSending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Sending code...</span>
                </>
              ) : (
                <span>Send Reset Code</span>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
            <div className="flex justify-center">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                inputType="tel"
                shouldAutoFocus
                containerStyle="flex items-center gap-2 sm:gap-2.5"
                renderInput={(props) => (
                  <input
                    {...props}
                    className="!h-12 !w-10 rounded-xl border border-white/15 bg-[#040a12] text-center font-mo text-lg font-bold text-tx outline-none transition-colors focus:border-cy sm:!h-13 sm:!w-12"
                  />
                )}
              />
            </div>

            <div>
              <label
                htmlFor="reset-new-password"
                className="mb-1.5 block font-mo text-xs text-mut"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="reset-new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-xl border border-white/15 bg-[#040a12] px-4 py-2.5 pr-10 text-sm text-tx outline-none transition-colors placeholder:text-mut/50 focus:border-cy"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-mut hover:text-tx"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-confirm-password"
                className="mb-1.5 block font-mo text-xs text-mut"
              >
                Confirm New Password
              </label>
              <input
                id="reset-confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full rounded-xl border border-white/15 bg-[#040a12] px-4 py-2.5 text-sm text-tx outline-none transition-colors placeholder:text-mut/50 focus:border-cy"
              />
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="submit"
                disabled={isResetting || otp.trim().length < 6}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isResetting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Resetting...</span>
                  </>
                ) : (
                  <span>Reset Password</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => void handleSendOtp()}
                disabled={isSending || cooldown > 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 font-mo text-xs text-tx transition-colors hover:border-cy hover:text-cy disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={isSending ? "animate-spin" : ""}
                />
                <span>{cooldown > 0 ? `${cooldown}s` : "Resend"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
