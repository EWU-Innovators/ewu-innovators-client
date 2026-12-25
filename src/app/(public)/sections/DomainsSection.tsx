"use client";

import { useRef } from "react";
import { DomainPanel } from "@/app/(public)/sections/components/DomainPanel";
import { DOMAIN_ITEMS } from "@/data/home.data";
import { gsap, prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function DomainsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const section = sectionRef.current;
      const track = trackRef.current;
      const bar = barRef.current;
      if (!section || !track || !bar) return;

      const dist = () => track.scrollWidth - window.innerWidth;

      const hx = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          end: () => `+=${dist()}`,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
          },
        },
      });

      const glyphs = track.querySelectorAll<HTMLElement>(".gl");
      glyphs.forEach((glyph) => {
        gsap.fromTo(
          glyph,
          { x: "-18vw" },
          {
            x: "12vw",
            ease: "none",
            scrollTrigger: {
              trigger: glyph.parentElement,
              containerAnimation: hx,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });

      const headings = track.querySelectorAll<HTMLElement>(".dp h3");
      headings.forEach((heading) => {
        gsap.from(heading, {
          x: "12vw",
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: heading.parentElement,
            containerAnimation: hx,
            start: "left 95%",
            end: "left 40%",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section className="hs" id="domains" ref={sectionRef}>
      <div className="hcap">Our Technical Domains</div>
      <div className="ht" id="ht" ref={trackRef}>
        {DOMAIN_ITEMS.map((domain) => (
          <DomainPanel key={domain.glyph} domain={domain} />
        ))}
      </div>
      <div className="hbw">
        <div className="hbar" id="hbar" ref={barRef} />
      </div>
    </section>
  );
}
