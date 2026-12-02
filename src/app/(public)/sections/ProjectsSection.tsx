"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProjectCard } from "@/app/(public)/sections/components/ProjectCard";
import { PROJECT_ITEMS } from "@/data/home.data";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      const cards = section.querySelectorAll<HTMLElement>(".pc");
      cards.forEach((card) => {
        gsap.from(card, {
          clipPath: "inset(0 0 100% 0)",
          y: 90,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        });

        const visual = card.querySelector<HTMLElement>(".pv");
        if (visual) {
          gsap.fromTo(
            visual,
            { yPercent: -9 },
            {
              yPercent: 9,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="projects" ref={sectionRef}>
      <SectionTitle title="Projects that shipped." />
      <div className="pg">
        {PROJECT_ITEMS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
