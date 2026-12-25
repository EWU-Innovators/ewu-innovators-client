"use client";

import { useRef } from "react";
import { usePublishedAchievements } from "@/hooks/queries/useAchievements";
import { useTeamShowcaseList } from "@/hooks/queries/useTeamShowcase";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";
import { AboutHeroSection } from "./sections/AboutHeroSection";
import { AboutStorySection } from "./sections/AboutStorySection";
import { AboutValuesSection } from "./sections/AboutValuesSection";
import {
  AboutMilestonesSection,
  type MilestoneItem,
} from "./sections/AboutMilestonesSection";
import { AboutLeadershipSection } from "./sections/AboutLeadershipSection";
import { AboutCtaSection } from "./sections/AboutCtaSection";

const FALLBACK_MILESTONES: MilestoneItem[] = [
  {
    year: "2026",
    title: "National robotics contest, finalist",
    description:
      "Atlas Rover reached the final round against teams from 20 universities.",
  },
  {
    year: "2025",
    title: "Inter-university CTF, top five",
    description:
      "Our security squad solved web and cryptography challenges under a 24-hour clock.",
  },
  {
    year: "2024",
    title: "First hackathon win",
    description:
      "SafeRoute was built and demoed in a single weekend, then went on to win best mobile app.",
  },
  {
    year: "2023",
    title: "Team founded",
    description:
      "A handful of students, one lab bench and a shared goal to ship.",
  },
];

export function AboutClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { data: achievements = [] } = usePublishedAchievements();
  const { data: members = [] } = useTeamShowcaseList();

  const milestones: MilestoneItem[] =
    achievements.length > 0
      ? achievements.slice(0, 4).map((item) => ({
          year: item.date
            ? new Date(item.date).getFullYear().toString()
            : new Date(item.createdAt).getFullYear().toString(),
          title: item.title,
          description: item.eventName
            ? item.eventName
            : "Published achievement by EWU Innovators.",
        }))
      : FALLBACK_MILESTONES;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || prefersReducedMotion()) return;

      animateSplitHeading(root);

      gsap.from(".about-hero-title", {
        y: 50,
        opacity: 0,
        rotate: 2,
        duration: 1,
        ease: "expo.out",
      });

      gsap.from(".about-hero-fade", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
        delay: 0.15,
      });

      gsap.from(".about-vcard", {
        y: 28,
        stagger: 0.08,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: ".about-vgrid", start: "top 92%" },
      });

      gsap.fromTo(
        ".about-tl-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-tl",
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      <AboutHeroSection />
      <AboutStorySection />
      <AboutValuesSection />
      <AboutMilestonesSection milestones={milestones} />
      <AboutLeadershipSection members={members} />
      <AboutCtaSection />
    </div>
  );
}
