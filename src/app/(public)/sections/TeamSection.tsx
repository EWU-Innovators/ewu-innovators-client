"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { TeamMemberCard } from "@/app/(public)/sections/components/TeamMemberCard";
import type { TeamShowcaseMember } from "@/types/home.types";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

interface TeamSectionProps {
  members: TeamShowcaseMember[];
}

export function TeamSection({ members }: TeamSectionProps) {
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
        title="Meet our team."
        highlight="team"
        subtitle="A multidisciplinary team of students bringing together engineering, software development, cybersecurity, and research to turn ambitious ideas into reality."
      />
      <div className="mt-[52px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {members.map((member, index) => (
          <TeamMemberCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </section>
  );
}
