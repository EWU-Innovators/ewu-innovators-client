"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { gsap, prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

const subscribeReducedMotion = (callback: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotionSnapshot = () => false;

export function CinematicIntro() {
  const { stop, start } = useLenisScroll();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion()) {
        start();
        return;
      }

      stop();

      const paths = overlay.querySelectorAll<SVGGeometryElement>(".intro-draw");
      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          start();
          setDismissed(true);
        },
      });

      tl.to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power2.inOut",
        },
        0.05,
      )
        .from(
          ".intro-dot",
          {
            scale: 0,
            opacity: 0,
            duration: 0.35,
            ease: "back.out(2.2)",
          },
          0.55,
        )
        .from(
          ".intro-wordmark",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "expo.out",
          },
          0.35,
        )
        .fromTo(
          ".intro-seam",
          { scaleY: 0, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power3.inOut",
          },
          0.8,
        )
        .to(
          ".intro-emblem",
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          1.25,
        )
        .to(
          ".intro-seam",
          {
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          1.55,
        )
        .to(
          ".intro-door-left",
          {
            xPercent: -102,
            duration: 1.05,
            ease: "expo.inOut",
            force3D: true,
          },
          1.45,
        )
        .to(
          ".intro-door-right",
          {
            xPercent: 102,
            duration: 1.05,
            ease: "expo.inOut",
            force3D: true,
          },
          1.45,
        )
        .call(
          () => {
            overlay.style.pointerEvents = "none";
            start();
          },
          [],
          2.05,
        );

      return () => {
        start();
      };
    },
    { scope: overlayRef },
  );

  if (reducedMotion || dismissed) {
    return null;
  }

  return (
    <div className="intro-overlay" ref={overlayRef} aria-hidden="true">
      <div className="intro-door intro-door-left" />
      <div className="intro-door intro-door-right" />
      <div className="intro-seam" />
      <div className="intro-emblem">
        <Image
          src="/images/logo.png"
          alt="EWU Innovators"
          width={180}
          height={180}
          priority
          className="intro-logo !h-44 !w-44 object-contain"
        />
        <div className="intro-wordmark !text-white">
          <span>EWU INNOVATORS</span>
        </div>
      </div>
    </div>
  );
}
