"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { FaqAccordion } from "@/app/(public)/sections/components/FaqAccordion";
import { FAQ_ITEMS } from "@/data/home.data";
import { useTeamShowcaseList } from "@/hooks/queries/useTeamShowcase";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: showcaseMembers = [] } = useTeamShowcaseList();

  const faqItems = FAQ_ITEMS.map((item) =>
    item.question === "How many members are part of EWU Innovators?"
      ? {
          ...item,
          answer: `Our collective currently features ${showcaseMembers.length} active core builders, researchers, designers, and track leads collaborating across multiple squads.`,
        }
      : item,
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      gsap.set(".fq", { opacity: 0, y: 50 });
      ScrollTrigger.batch(".fq", {
        start: "top 92%",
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
    <section id="faq" ref={sectionRef}>
      <div className="two" style={{ alignItems: "start" }}>
        <SectionTitle title="	Frequently Asked Questions." />
        <FaqAccordion items={faqItems} />
      </div>
    </section>
  );
}
