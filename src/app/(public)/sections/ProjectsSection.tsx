"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProjectCard } from "@/app/(public)/sections/components/ProjectCard";
import { usePublishedTeamProjects } from "@/hooks/queries/useTeamProjects";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: projects = [] } = usePublishedTeamProjects();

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
      if (!section || prefersReducedMotion() || projects.length === 0) return;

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
        if (visual && window.innerWidth >= 768) {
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
    { scope: sectionRef, dependencies: [projects.length] },
  );

  return (
    <section id="projects" ref={sectionRef}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle title="Engineering Ideas Into Reality" />
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 pb-2 font-mo text-xs font-medium text-cy transition-colors hover:underline"
        >
          <span>Explore All Projects</span>
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="pg">
        {projects.slice(0, 4).map((project) => (
          <ProjectCard
            key={project.id}
            href={`/projects/${project.slug}`}
            project={{
              title: project.title,
              description: project.description || "",
              tags: project.tags || [],
              coverImage: project.coverImage,
              liveUrl: project.liveUrl,
              githubClientUrl: project.githubClientUrl,
              githubServerUrl: project.githubServerUrl,
              x: "30%",
              y: "40%",
            }}
          />
        ))}
      </div>
    </section>
  );
}
