"use client";

import { useRef } from "react";
import { ManifestoText } from "@/app/(public)/sections/components/ManifestoText";
import { StatsGrid } from "@/app/(public)/sections/components/StatsGrid";
import { gsap, prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function ManifestoStatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        "#mf .sw",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: "#mf",
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          },
        },
      );

      const statCounters =
        sectionRef.current?.querySelectorAll<HTMLElement>(".stat strong") ?? [];
      statCounters.forEach((el) => {
        const targetValue = Number(el.dataset.n ?? "0");
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: targetValue,
            snap: { textContent: 1 },
            duration: 2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.from(".stat", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".stats",
          start: "top 85%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="about" ref={sectionRef}>
      <ManifestoText />
      <StatsGrid />
    </section>
  );
}
