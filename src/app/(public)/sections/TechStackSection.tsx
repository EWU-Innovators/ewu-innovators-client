"use client";

import { useEffect, useRef, useState } from "react";
import { TechStackCanvas } from "@/app/(public)/sections/components/TechStackCanvas";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { STACK_TRACKS } from "@/data/home.data";
import type { StackTrackId } from "@/types/home.types";
import { cn } from "@/utils/cn";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/utils/gsapAnimations";

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTrack, setActiveTrack] = useState<StackTrackId | "all">("all");
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMountCanvas(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      gsap.from(".stack-tabs", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".stack-tabs",
          start: "top 86%",
        },
      });

      gsap.from(".stack-stage", {
        scale: 0.92,
        opacity: 0,
        duration: 1.05,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".stack-stage",
          start: "top 85%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="stack" className="stack-sec" ref={sectionRef}>
      <div className="two stack-layout">
        <div className="stack-copy">
          <SectionTitle
            title="One Community. Multiple Engineering Disciplines."
            subtitle="Our work spans software engineering, mobile development, cybersecurity, and robotics. We combine different technical disciplines to design, develop, test, and improve solutions to real-world challenges."
          />

          <div
            className="stack-tabs"
            role="group"
            aria-label="Filter campus tech stack tracks"
          >
            <button
              type="button"
              className={cn("stack-tab-btn", activeTrack === "all" && "active")}
              onClick={() => setActiveTrack("all")}
            >
              All
            </button>
            {STACK_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                className={cn(
                  "stack-tab-btn",
                  activeTrack === track.id && "active",
                )}
                onClick={() => setActiveTrack(track.id)}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>

        {shouldMountCanvas ? (
          <TechStackCanvas tracks={STACK_TRACKS} activeTrack={activeTrack} />
        ) : (
          <div className="stack-stage" />
        )}
      </div>
    </section>
  );
}
