"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { AchievementCard } from "@/app/(public)/sections/components/AchievementCard";
import { usePublishedAchievements } from "@/hooks/queries/useAchievements";
import { stripMarkdown } from "@/utils/stripMarkdown";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: achievements = [] } = usePublishedAchievements();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion() || achievements.length === 0) {
        return;
      }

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
    { scope: sectionRef, dependencies: [achievements.length] },
  );

  return (
    <section id="wins" ref={sectionRef}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          title="Recognition & Achievements"
          highlight="Achievements"
          subtitle="Contests, finals, and milestones from EWU Innovators."
        />
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1.5 pb-2 font-mo text-xs font-medium text-cy transition-colors hover:underline"
        >
          <span>Explore All Achievements</span>
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="ach-grid">
        {achievements.map((item, index) => (
          <AchievementCard
            key={item.id}
            href={`/achievements/${item.slug}`}
            item={{
              year: String(
                item.date
                  ? new Date(item.date).getFullYear()
                  : new Date(item.createdAt).getFullYear(),
              ),
              track: item.eventName || "Achievement",
              title: item.title,
              description: item.description
                ? stripMarkdown(item.description)
                : "",
              image: item.coverImage || "/images/placeholder.png",
              imageAlt: item.title,
            }}
            featured={(index + 1) % 3 === 0}
          />
        ))}
      </div>
    </section>
  );
}
