"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicPostCard } from "@/components/shared/PublicPostCard";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { usePublishedPosts } from "@/hooks/queries/usePosts";
import {
  animateSplitHeading,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function PostsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: posts = [], isLoading } = usePublishedPosts();
  const latestPosts = posts.slice(0, 3);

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
      if (!section || prefersReducedMotion() || latestPosts.length === 0) {
        return;
      }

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
    { scope: sectionRef, dependencies: [latestPosts.length] },
  );

  return (
    <section id="posts" ref={sectionRef}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle title="Knowledge & Insights" />
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 pb-2 font-mo text-xs font-medium text-cy transition-colors hover:underline"
        >
          <span>Explore All Insights</span>
          <ArrowRight size={14} />
        </Link>
      </div>
      {isLoading ? (
        <div className="pg2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-[360px] animate-pulse rounded-[20px] border border-white/8 bg-[#06101a]"
            />
          ))}
        </div>
      ) : (
        <div className="pg2">
          {latestPosts.map((post) => (
            <PublicPostCard key={post.id} post={post} className="pcd" />
          ))}
        </div>
      )}
    </section>
  );
}
