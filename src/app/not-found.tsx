import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] py-20 text-center text-tx">
      <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-cy/30 bg-cy/10 text-cy shadow-[0_0_32px_rgba(var(--cy-rgb),0.18)]">
        <Compass size={30} />
      </div>

      <p className="font-d text-7xl font-extrabold tracking-tight text-cy sm:text-8xl">
        404
      </p>

      <h1 className="mt-2 font-d text-2xl font-bold tracking-tight text-tx sm:text-3xl">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-mut sm:text-base">
        The page you are looking for doesn&apos;t exist, was moved, or has been
        removed.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </Link>
    </main>
  );
}
