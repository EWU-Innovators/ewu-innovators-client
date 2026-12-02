"use client";

import { useRef } from "react";
import { MARQUEE_ITEMS } from "@/data/home.data";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function MarqueeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = trackRef.current;
      if (!track) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 28,
        repeat: -1,
      });

      let boost = 0;
      ScrollTrigger.create({
        onUpdate: (self) => {
          boost = Math.min(Math.abs(self.getVelocity()) / 180, 12);
        },
      });

      const onTick = () => {
        boost *= 0.94;
        tween.timeScale(1 + boost);
      };

      gsap.ticker.add(onTick);

      return () => {
        gsap.ticker.remove(onTick);
      };
    },
    { scope: containerRef },
  );

  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="mq" aria-hidden="true" ref={containerRef}>
      <div className="track" id="track" ref={trackRef}>
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
