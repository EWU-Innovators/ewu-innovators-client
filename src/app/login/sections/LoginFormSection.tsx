"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { useLogin } from "@/hooks/queries/useAuth";
import { cn } from "@/utils/cn";
import { loginSchema } from "@/validation/auth.validation";

export function LoginFormSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const loginMutation = useLogin(() => {
    router.push(redirectTarget);
    router.refresh();
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]?.toString();
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    loginMutation.mutate(parsed.data);
  };

  return (
    <div className="w-full max-w-md">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 font-mo text-xs text-mut transition-colors hover:text-cy"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Back to Home
      </Link>

      <div className="rounded-3xl border border-white/10 bg-[#06101a]/95 p-7 shadow-[0_30px_90px_-35px_rgba(var(--cy-rgb),0.35)] sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="EWU Innovators"
            width={48}
            height={48}
            className="h-12 w-12 flex-none object-contain"
          />
          <div>
            <h1 className="font-d text-xl font-bold tracking-tight text-tx">
              Member Portal
            </h1>
            <p className="font-mo text-xs text-mut">
              Sign in with your EWU Innovators account
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label className="mb-1.5 block font-mo text-xs text-mut">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              placeholder="you@example.com"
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
            <div className="mb-1.5 flex items-center justify-between">
              <label className="block font-mo text-xs text-mut">
                Password
              </label>
              <Link
                href="/reset-password"
                className="font-mo text-xs text-cy transition-opacity hover:opacity-80"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                placeholder="••••••••"
                className={cn(
                  "w-full rounded-xl border bg-[#040a12] py-2.5 pr-10 pl-3.5 text-sm text-tx placeholder:text-mut focus:outline-none",
                  errors.password
                    ? "border-red-500"
                    : "border-white/10 focus:border-cy",
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-mut transition-colors hover:text-tx cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password ? (
              <p className="mt-1.5 font-mo text-xs text-red-500">
                {errors.password}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cy px-6 py-2.5 font-d text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            {loginMutation.isPending ? (
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <LogIn size={16} aria-hidden="true" />
            )}
            <span>{loginMutation.isPending ? "Signing in..." : "Sign In"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
