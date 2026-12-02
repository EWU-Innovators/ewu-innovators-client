"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { AchievementCard } from "@/app/(public)/sections/components/AchievementCard";
import { ACHIEVEMENT_ITEMS } from "@/data/home.data";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      gsap.set(".ach-card", { opacity: 0, y: 50 });
      ScrollTrigger.batch(".ach-card", {
        start: "top 90%",
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 1,
            ease: "expo.out",
            overwrite: true,
          }),
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="wins" ref={sectionRef}>
      <SectionTitle
        title="Proof, not promises."
        highlight="Proof"
        subtitle="Contests, finals and open-source work from our members. Sample entries shown here."
      />
      <div className="ach-grid">
        {ACHIEVEMENT_ITEMS.map((item, index) => (
          <AchievementCard
            key={`${item.year}-${item.title}`}
            item={item}
            featured={(index + 1) % 3 === 0}
          />
        ))}
      </div>
    </section>
  );
}
