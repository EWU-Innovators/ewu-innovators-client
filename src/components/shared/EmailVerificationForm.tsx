"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import OtpInput from "react-otp-input";
import { CheckCircle2, Loader2, MailCheck, RefreshCw, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

interface EmailVerificationFormProps {
  email: string;
  autoSendOnMount?: boolean;
  inline?: boolean;
  onVerified?: () => void;
  title?: string;
  subtitle?: string;
}

export function EmailVerificationForm({
  email,
  autoSendOnMount = false,
  inline = false,
  onVerified,
  title = "Verify your email",
  subtitle,
}: EmailVerificationFormProps) {
  const [otp, setOtp] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [modalOpen, setModalOpen] = useState(autoSendOnMount);
  const [cooldown, setCooldown] = useState(0);
  const [verified, setVerified] = useState(false);
  const hasAutoSentRef = useRef(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleSendOtp = async () => {
    if (!email || isSending || cooldown > 0) return;
    setIsSending(true);
    try {
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "email-verification",
      });
      if (error) {
        toast.error(error.message || "Failed to send verification code");
        return;
      }
      setModalOpen(true);
      setCooldown(60);
      toast.success("Verification code sent to your email");
    } catch {
      toast.error("Failed to send verification code");
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (autoSendOnMount && email && !hasAutoSentRef.current) {
      hasAutoSentRef.current = true;
      void handleSendOtp();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSendOnMount, email]);

  const handleVerify = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = otp.trim();
    if (trimmed.length < 6) {
      toast.error("Please enter the 6-digit verification code");
      return;
    }

    setIsVerifying(true);
    try {
      const { error } = await authClient.emailOtp.verifyEmail({
        email,
        otp: trimmed,
      });
      if (error) {
        toast.error(error.message || "Invalid or expired verification code");
        return;
      }
      setVerified(true);
      setModalOpen(false);
      toast.success("Email verified successfully");
      onVerified?.();
    } catch {
      toast.error("Failed to verify email");
    } finally {
      setIsVerifying(false);
    }
  };

  if (verified) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
        <CheckCircle2 size={28} className="mx-auto text-emerald-400" />
        <p className="mt-2 font-d text-base font-bold text-tx">
          Email Verified
        </p>
        <p className="mt-1 text-xs text-mut">
          {email} has been verified successfully.
        </p>
      </div>
    );
  }

  if (inline) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
            <MailCheck size={18} />
          </span>
          <div>
            <h3 className="font-d text-lg font-bold text-tx">{title}</h3>
            <p className="text-xs text-mut">
              {subtitle ?? (
                <>
                  Enter the 6-digit code sent to{" "}
                  <span className="font-mo text-cy">{email}</span>
                </>
              )}
            </p>
          </div>
        </div>

        <form onSubmit={handleVerify} className="space-y-5">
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

          <div className="flex items-center gap-2.5">
            <button
              type="submit"
              disabled={isVerifying || otp.trim().length < 6}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Verify Email</span>
              )}
            </button>

            <button
              type="button"
              onClick={handleSendOtp}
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
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
            <MailCheck size={18} />
          </span>
          <div>
            <h3 className="font-d text-base font-bold text-tx">{title}</h3>
            <p className="mt-0.5 text-xs text-mut">
              {subtitle ??
                `Click below to receive a 6-digit verification code at ${email}.`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSendOtp}
          disabled={isSending}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isSending ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send Verification Code</span>
          )}
        </button>
      </div>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-cy/30 bg-gradient-to-b from-[#081320] to-[#050d16] p-6 shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/5 text-mut transition-colors hover:border-cy/40 hover:text-tx"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
                <MailCheck size={18} />
              </span>
              <div>
                <h3 className="font-d text-lg font-bold text-tx">
                  Enter Verification Code
                </h3>
                <p className="text-xs text-mut">
                  Sent to <span className="font-mo text-cy">{email}</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleVerify} className="mt-6 space-y-5">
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

              <div className="flex items-center gap-2.5">
                <button
                  type="submit"
                  disabled={isVerifying || otp.trim().length < 6}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Verify Email</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSendOtp}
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
          </div>
        </div>
      ) : null}
    </>
  );
}
