"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { LabFloatingCards } from "@/app/(public)/sections/components/LabFloatingCards";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

export function ParallaxLabSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      const labTrigger = () => ({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      });

      const pxCards = section.querySelectorAll<HTMLElement>("[data-px]");
      pxCards.forEach((el) => {
        const factor = Number(el.dataset.px ?? "0");
        gsap.fromTo(
          el,
          { y: () => factor * window.innerHeight * 0.45 },
          {
            y: () => -factor * window.innerHeight * 0.45,
            ease: "none",
            scrollTrigger: labTrigger(),
          },
        );
      });

      gsap.fromTo(
        ".t1",
        { xPercent: -30 },
        { xPercent: 10, ease: "none", scrollTrigger: labTrigger() },
      );
      gsap.fromTo(
        ".t2",
        { xPercent: 25 },
        { xPercent: -25, ease: "none", scrollTrigger: labTrigger() },
      );
      gsap.fromTo(
        ".t3",
        { xPercent: -10 },
        { xPercent: 30, ease: "none", scrollTrigger: labTrigger() },
      );
      gsap.fromTo(
        ".pxbg",
        { yPercent: -12 },
        { yPercent: 12, ease: "none", scrollTrigger: labTrigger() },
      );

      gsap.from(".bar", {
        scaleY: 0,
        transformOrigin: "bottom",
        stagger: 0.08,
        duration: 1,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="px"
      id="lab"
      aria-label="Inside the lab"
      ref={sectionRef}
    >
      <div className="pxbg" />
      <div className="pxt t1" aria-hidden="true">
        build
      </div>
      <div className="pxt t2" aria-hidden="true">
        break
      </div>
      <div className="pxt t3" aria-hidden="true">
        ship
      </div>

      <LabFloatingCards />

      <div className="pxc">
        <SectionTitle
          title="From idea to prototype in one semester."
          highlight="prototype"
          align="center"
          subtitle="Code, circuits and exploits all start on the same whiteboard. Then we build until it runs."
        />
      </div>
    </section>
  );
}
