"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { TeamMemberCard } from "@/app/(public)/sections/components/TeamMemberCard";
import { TEAM_MEMBERS } from "@/data/home.data";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      gsap.from(".mc", {
        y: 90,
        opacity: 0,
        stagger: 0.1,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".mg",
          start: "top 85%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="team" ref={sectionRef}>
      <SectionTitle
        title="The people behind the builds."
        subtitle="Hover a card to switch the light on. Sample profiles shown here. To use real photos, swap each placeholder for a transparent PNG."
      />
      <div className="mg">
        {TEAM_MEMBERS.map((member) => (
          <TeamMemberCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}
