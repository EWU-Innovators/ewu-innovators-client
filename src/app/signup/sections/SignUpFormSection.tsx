"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, ShieldAlert } from "lucide-react";
import { EmailVerificationForm } from "@/components/shared/EmailVerificationForm";
import { useAcceptInvitation } from "@/hooks/queries/useAuth";
import { cn } from "@/utils/cn";
import { signUpSchema } from "@/validation/auth.validation";

export function SignUpFormSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";
  const invitedEmail = searchParams.get("email")?.trim() ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState(invitedEmail);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<
    string | null
  >(null);

  const acceptMutation = useAcceptInvitation(() => {
    setPendingVerificationEmail(email.trim());
  });

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  if (!token) {
    return (
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 text-center shadow-2xl sm:p-8">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-300">
          <ShieldAlert size={22} />
        </div>
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx">
          Invite-Only Access
        </h1>
        <p className="mt-2 text-sm text-mut">
          Public sign-up is disabled. Please use the invitation link sent to
          your email to create an account.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-mo text-xs font-medium text-tx transition-colors hover:border-cy hover:text-cy"
        >
          Back to Sign In
        </Link>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const parsed = signUpSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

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
    acceptMutation.mutate({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
      token,
    });
  };

  if (pendingVerificationEmail) {
    return (
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 shadow-2xl sm:p-8">
        <EmailVerificationForm
          email={pendingVerificationEmail}
          inline
          onVerified={() => {
            setTimeout(() => router.push("/login"), 1000);
          }}
        />
        <div className="mt-5 border-t border-white/10 pt-4 text-center">
          <Link
            href="/login"
            className="font-mo text-xs text-mut transition-colors hover:text-cy"
          >
            Continue to Sign In →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#06101a]/95 p-6 shadow-2xl sm:p-8">
      <div className="mb-6">
        <h1 className="font-d text-2xl font-bold tracking-tight text-tx">
          Create your account
        </h1>
        <p className="mt-1 text-sm text-mut">
          Complete your details below to join EWU Innovators.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block font-mo text-xs text-mut">
            Full Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            placeholder="Enter your full name"
            className={cn(
              "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none",
              errors.name
                ? "border-red-500"
                : "border-white/10 focus:border-cy",
            )}
          />
          {errors.name ? (
            <p className="mt-1.5 font-mo text-xs text-red-500">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-1.5 block font-mo text-xs text-mut">
            Email *
          </label>
          <input
            type="email"
            value={email}
            disabled={Boolean(invitedEmail)}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            placeholder="you@example.com"
            className={cn(
              "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 text-sm text-tx placeholder:text-mut focus:outline-none disabled:cursor-not-allowed disabled:opacity-65",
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
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              placeholder="••••••••"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 pr-10 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors.password
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-mut hover:text-tx cursor-pointer"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password ? (
            <p className="mt-1.5 font-mo text-xs text-red-500">
              {errors.password}
            </p>
          ) : null}
        </div>

        <div>
          <label className="mb-1.5 block font-mo text-xs text-mut">
            Confirm Password *
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearFieldError("confirmPassword");
              }}
              placeholder="••••••••"
              className={cn(
                "w-full rounded-xl border bg-[#040a12] px-3.5 py-2.5 pr-10 text-sm text-tx placeholder:text-mut focus:outline-none",
                errors.confirmPassword
                  ? "border-red-500"
                  : "border-white/10 focus:border-cy",
              )}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute top-1/2 right-3 -translate-y-1/2 text-mut hover:text-tx cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword ? (
            <p className="mt-1.5 font-mo text-xs text-red-500">
              {errors.confirmPassword}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={acceptMutation.isPending}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {acceptMutation.isPending ? (
            <Loader2 size={14} className="animate-spin" />
          ) : null}
          <span>Create Account</span>
        </button>
      </form>
    </div>
  );
}
