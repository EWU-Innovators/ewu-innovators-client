"use client";

import { useRef } from "react";
import { SplitText } from "@/components/shared/SplitText";
import { ContactInfoGrid } from "@/app/(public)/sections/components/ContactInfoGrid";
import { gsap, prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      gsap.from("#big .sc", {
        yPercent: 110,
        rotateX: -70,
        opacity: 0,
        stagger: 0.04,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      gsap.from(".mail, .cg > div", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".mail",
          start: "top 90%",
        },
      });

      gsap.to(".glow", {
        scale: 1.4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          scrub: true,
        },
      });

      gsap.fromTo(
        ".cs-grid",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section className="cs" id="contact" ref={sectionRef}>
      <div className="cs-grid" aria-hidden="true" />
      <div className="cs-rings" aria-hidden="true">
        <span className="cs-ring cs-ring-outer" />
        <span className="cs-ring cs-ring-inner" />
      </div>
      <div className="glow" />
      <SplitText
        as="h2"
        id="big"
        className="big"
        by="c"
        text="Contact us."
      />
      <a className="mail" href="mailto:contact@ewuinnovators.com">
        contact@ewuinnovators.com
      </a>
      <ContactInfoGrid />
    </section>
  );
}
