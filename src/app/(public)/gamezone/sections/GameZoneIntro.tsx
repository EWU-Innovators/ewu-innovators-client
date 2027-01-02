"use client";

import { useEffect, useState } from "react";
import { Gamepad2 } from "lucide-react";

export function GameZoneIntro() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const startFrame = requestAnimationFrame(() => setStarted(true));
    const fadeTimer = setTimeout(() => setFading(true), 850);
    const hideTimer = setTimeout(() => setVisible(false), 1300);

    return () => {
      cancelAnimationFrame(startFrame);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#03070c] transition-opacity duration-450 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(var(--cy-rgb),0.24),transparent_68%)] blur-3xl sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,182,255,0.14),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,182,255,0.14),transparent_70%)] blur-3xl" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-3 -rotate-12 text-cy">
          <Gamepad2 className="h-20 w-20 sm:h-24 sm:w-24" />
        </div>
        <h2 className="font-d text-4xl font-extrabold tracking-tight text-tx sm:text-6xl">
          Game <span className="text-cy">Zone</span>
        </h2>
        <div className="mt-5 h-1.5 w-52 overflow-hidden rounded-full bg-white/10 sm:w-64">
          <div
            className={`h-full rounded-full bg-cy shadow-[0_0_12px_#38b6ff] transition-all duration-800 ease-out ${
              started ? "w-full" : "w-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
