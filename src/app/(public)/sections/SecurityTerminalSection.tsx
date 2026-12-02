"use client";

import { useRef } from "react";
import { SecurityTerminal } from "@/app/(public)/sections/components/SecurityTerminal";
import { TerminalCopy } from "@/app/(public)/sections/components/TerminalCopy";
import { TERMINAL_LINES } from "@/data/home.data";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function SecurityTerminalSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      const lineElements = section.querySelectorAll<HTMLElement>("#tb > div");
      const typingTimeline = gsap.timeline({ paused: true });

      lineElements.forEach((el, index) => {
        const line = TERMINAL_LINES[index];
        if (!line) return;
        el.textContent = "";
        const counter = { n: 0 };
        typingTimeline
          .to(counter, {
            n: line.text.length,
            duration: Math.max(
              0.3,
              line.text.length * (line.variant === "cmd" ? 0.045 : 0.012),
            ),
            ease: "none",
            onUpdate: () => {
              el.textContent = line.text.slice(0, Math.round(counter.n));
            },
          })
          .to({}, { duration: line.variant === "cmd" ? 0.35 : 0.08 });
      });

      ScrollTrigger.create({
        trigger: "#term",
        start: "top 72%",
        once: true,
        onEnter: () => typingTimeline.play(),
      });

      gsap.from("#term", {
        y: 80,
        opacity: 0,
        rotateX: 12,
        transformPerspective: 900,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger: "#term",
          start: "top 88%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef}>
      <div className="two">
        <TerminalCopy />
        <SecurityTerminal lines={TERMINAL_LINES} />
      </div>
    </section>
  );
}
