"use client";

import { useRef } from "react";
import Image from "next/image";
import { Gamepad2, Play } from "lucide-react";
import { GAMES } from "@/data/gamezone.data";
import { gsap, prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function GameZoneSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".gz-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "expo.out",
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="mt-10 flex flex-col gap-7">
      {GAMES.map((game, index) => (
        <div
          key={game.id}
          className="gz-card group relative flex min-h-[290px] w-full items-end overflow-hidden rounded-2xl border border-white/10 bg-[#06101a] transition-all duration-300 hover:border-cy/50 hover:shadow-[0_24px_70px_-20px_rgba(var(--cy-rgb),0.35)] sm:min-h-[460px] sm:rounded-3xl"
        >
          <Image
            src={game.coverImage}
            alt={game.title}
            fill
            unoptimized
            priority={index === 0}
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Arcade Vignette & Scanline Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03070c]/95 via-[#03070c]/55 to-transparent sm:via-[#03070c]/30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03070c]/85 via-[#03070c]/30 to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-15 bg-[repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(255,255,255,0.06)_3px,rgba(255,255,255,0.06)_4px)]" />

          {/* Top HUD Bar */}
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-end sm:top-6 sm:right-7 sm:left-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#03070c]/75 px-2.5 py-1 font-mo text-[10px] uppercase tracking-widest text-emerald-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Playable
            </span>
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 max-w-xl p-5 sm:p-10">
            <h2 className="font-d text-2xl font-extrabold tracking-tight text-tx sm:text-4xl">
              {game.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-tx/80 sm:mt-2.5 sm:text-base">
              {game.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-4">
              <a
                href={game.href}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cy px-4 py-2 font-d text-xs font-semibold text-[#020811] shadow-[0_0_24px_rgba(var(--cy-rgb),0.4)] transition-all duration-200 hover:scale-[1.03] hover:opacity-95 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Play size={14} className="fill-current" />
                <span>Play now</span>
              </a>
              <span className="font-mo text-[11px] text-tx/75 sm:text-xs">
                {game.note}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
