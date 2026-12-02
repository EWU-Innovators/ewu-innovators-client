import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let gsapConfigured = false;

export function ensureGsapSetup(): void {
  if (gsapConfigured) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  if (typeof window !== "undefined") {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    });
    gsap.ticker.lagSmoothing(0);
  }
  gsapConfigured = true;
}

ensureGsapSetup();

export { gsap, ScrollTrigger, useGSAP };

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function animateSplitHeading(container: HTMLElement): void {
  const headings = container.querySelectorAll<HTMLElement>(".sh");
  headings.forEach((heading) => {
    const words = heading.querySelectorAll<HTMLElement>(".sw");
    if (!words.length) return;
    gsap.from(words, {
      y: 70,
      opacity: 0,
      rotate: 5,
      stagger: 0.09,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 85%",
      },
    });

    const highlightPaths =
      heading.querySelectorAll<SVGGeometryElement>(".sh-hl-path");
    if (highlightPaths.length) {
      highlightPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.to(highlightPaths, {
        strokeDashoffset: 0,
        duration: 0.8,
        stagger: 0.14,
        delay: 0.38,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 85%",
        },
      });
    }
  });
}
