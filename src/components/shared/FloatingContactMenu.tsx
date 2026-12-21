"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FLOATING_CONTACT_LINKS } from "@/data/home.data";
import type { SocialBrand } from "@/types/home.types";
import { cn } from "@/utils/cn";

const subscribeReducedMotion = (callback: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotionSnapshot = () => false;

const RADIAL_ANGLES_DEG = [-90, -120, -150, -180] as const;
const RADIAL_RADIUS_PX = 104;

const SPRING_CONFIG = {
  type: "spring",
  stiffness: 380,
  damping: 22,
  mass: 0.72,
} as const;

function SocialIcon({ brand }: { brand: SocialBrand }) {
  switch (brand) {
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.05-1.56A9.9 9.9 0 1 0 12.04 2Zm5.78 13.97c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.36.08.13.08.76-.16 1.44Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case "gmail":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.2" />
          <path d="m3.6 7.2 8.4 6.1 8.4-6.1" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-3.04-1.62-4.77-4.08-4.77-1.88 0-2.72 1.03-3.19 1.76V8.5H9.8c.05.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.92 1.01 1.92 2.49v5.89h3.36v-6.48Z" />
        </svg>
      );
  }
}

export function FloatingContactMenu() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (pathname.startsWith("/dashboard")) return null;

  return (
    <div
      className={cn("fab-contact", open && "open")}
      ref={containerRef}
      aria-label="Quick contact channels"
    >
      <AnimatePresence>
        {open ? (
          <>
            {FLOATING_CONTACT_LINKS.map((item, index) => {
              const deg = RADIAL_ANGLES_DEG[index] ?? -135;
              const rad = (deg * Math.PI) / 180;
              const x = Math.round(Math.cos(rad) * RADIAL_RADIUS_PX);
              const y = Math.round(Math.sin(rad) * RADIAL_RADIUS_PX);
              const isExternal = item.href.startsWith("http");

              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  className={cn("fab-item", `fab-item-${item.id}`)}
                  onClick={() => setOpen(false)}
                  initial={
                    reducedMotion
                      ? { x, y, opacity: 1, scale: 1 }
                      : { x: 0, y: 0, opacity: 0, scale: 0.35 }
                  }
                  animate={{ x, y, opacity: 1, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { x: 0, y: 0, opacity: 0, scale: 0.35 }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0.1 }
                      : { ...SPRING_CONFIG, delay: index * 0.045 }
                  }
                  whileHover={reducedMotion ? undefined : { scale: 1.12 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                >
                  <SocialIcon brand={item.id} />
                  <span className="fab-tooltip">{item.label}</span>
                </motion.a>
              );
            })}
          </>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        className="fab-trigger"
        aria-expanded={open}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        onClick={() => setOpen((prev) => !prev)}
        whileHover={reducedMotion ? undefined : { scale: 1.07 }}
        whileTap={reducedMotion ? undefined : { scale: 0.93 }}
        transition={SPRING_CONFIG}
      >
        <span className="fab-trigger-icon">
          {open ? (
            <X size={22} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <MessageCircle size={22} strokeWidth={2.1} aria-hidden="true" />
          )}
        </span>
      </motion.button>
    </div>
  );
}
