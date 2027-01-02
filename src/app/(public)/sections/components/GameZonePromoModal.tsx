"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, X } from "lucide-react";

const STORAGE_KEY = "ewu-gamezone-promo";

export function GameZonePromoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-cy/35 bg-[#06101a] shadow-[0_24px_80px_-20px_rgba(56,182,255,0.45)]">
        {/* Top Banner Image */}
        <div className="relative h-52 w-full overflow-hidden sm:h-56">
          <Image
            src="/games/himrekha/himrekha-cover.jpg"
            alt="EWU Game Zone — Himrekha"
            fill
            unoptimized
            priority
            sizes="(max-width: 640px) 100vw, 448px"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101a] via-[#06101a]/25 to-transparent" />

          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 font-mo text-[10px] font-bold uppercase tracking-wider text-[#020811] shadow-md">
            <Sparkles size={11} />
            New Feature
          </span>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close announcement"
            className="absolute top-3.5 right-3.5 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-cy hover:bg-black/80"
          >
            <X size={16} />
          </button>
        </div>

        {/* Bottom Content */}
        <div className="p-6 pt-3 text-center sm:p-7 sm:pt-4">
          <h3 className="font-d text-2xl font-extrabold tracking-tight text-tx">
            Welcome to <span className="text-cy">Game Zone</span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mut">
            Play interactive browser games built by EWU Innovators — starting
            with <strong className="text-tx">Himrekha</strong>. Free on both
            phone and desktop.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/gamezone"
              onClick={handleClose}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-d text-sm font-semibold text-[#020811] transition-opacity hover:opacity-90"
            >
              <span>Play Now</span>
              <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-mo text-xs text-mut transition-colors hover:border-white/30 hover:text-tx"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
