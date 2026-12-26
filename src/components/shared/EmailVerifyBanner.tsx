"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MailWarning, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export function EmailVerifyBanner() {
  const pathname = usePathname();
  const { data: sessionData, isPending } = useSession();
  const [dismissed, setDismissed] = useState(false);

  if (
    pathname === "/dashboard/settings/account" ||
    isPending ||
    dismissed ||
    !sessionData?.user ||
    sessionData.user.emailVerified
  ) {
    return null;
  }

  return (
    <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-cy/30 bg-[#081320]/95 px-4 py-3 text-sm shadow-[0_8px_30px_-12px_rgba(var(--cy-rgb),0.25)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
          <MailWarning size={16} />
        </span>
        <p className="truncate text-xs text-tx/90 sm:text-sm">
          Your email{" "}
          <span className="font-mo text-cy">{sessionData.user.email}</span> is
          not verified yet.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          href="/dashboard/settings/account"
          className="rounded-xl bg-cy px-3.5 py-1.5 font-d text-xs font-semibold text-[#020811] transition-opacity hover:opacity-90"
        >
          Verify now
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss verification warning"
          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/5 text-mut transition-colors hover:border-cy/40 hover:text-tx"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
