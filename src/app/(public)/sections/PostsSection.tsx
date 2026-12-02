"use client";

import { useRef } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { PostCard } from "@/app/(public)/sections/components/PostCard";
import { POST_ITEMS } from "@/data/home.data";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function PostsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      animateSplitHeading(section);

      gsap.set(".pcd", { opacity: 0, y: 50 });
      ScrollTrigger.batch(".pcd", {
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
    <section id="posts" ref={sectionRef}>
      <SectionTitle title="Latest posts." />
      <div className="pg2">
        {POST_ITEMS.slice(0, 3).map((post) => (
          <PostCard key={post.title} post={post} />
        ))}
      </div>
    </section>
  );
}
