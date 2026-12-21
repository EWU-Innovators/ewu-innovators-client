import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SignUpFormSection } from "@/app/signup/sections/SignUpFormSection";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-12 text-tx">
      <div className="mb-4 w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mo text-xs text-mut transition-colors hover:text-cy"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="h-[460px] w-full max-w-md animate-pulse rounded-3xl border border-white/10 bg-[#06101a]" />
        }
      >
        <SignUpFormSection />
      </Suspense>
    </main>
  );
}
