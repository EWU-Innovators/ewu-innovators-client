"use client";

import { useRef } from "react";
import { SplitText } from "@/components/shared/SplitText";
import { HeroContent } from "@/app/(public)/sections/components/HeroContent";
import { HeroThreeTechWaveCanvas } from "@/app/(public)/sections/components/HeroThreeTechWaveCanvas";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/utils/gsapAnimations";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const ft = titleRef.current;
      const hero = heroRef.current;
      const slot = slotRef.current;
      if (!ft || !hero || !slot) return;

      let startCenterX = document.documentElement.clientWidth / 2;
      let startCenterY = window.innerHeight / 2;

      const syncTitleSlot = () => {
        ft.style.fontSize = "100px";
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;
        const maxByWidth =
          (100 * Math.min(viewportWidth * 0.92, 1560)) / ft.offsetWidth;
        const maxByHeight = (100 * (viewportHeight * 0.34)) / ft.offsetHeight;
        const fs = Math.min(maxByWidth, maxByHeight, 220);
        ft.style.fontSize = `${fs}px`;

        const titleHeight = ft.offsetHeight;
        document.documentElement.style.setProperty("--fs", `${fs}px`);
        document.documentElement.style.setProperty("--fh", `${titleHeight}px`);

        const slotRect = slot.getBoundingClientRect();
        startCenterX = slotRect.left + slotRect.width / 2;
        startCenterY = slotRect.top + window.scrollY + slotRect.height / 2;

        ft.style.left = `${startCenterX}px`;
        ft.style.top = `${startCenterY}px`;
      };

      syncTitleSlot();
      ft.style.visibility = "visible";

      const ready = document.fonts?.ready ?? Promise.resolve();
      let mounted = true;
      ready.then(() => {
        if (!mounted) return;
        syncTitleSlot();
        ScrollTrigger.refresh();
      });

      const handleResize = () => {
        syncTitleSlot();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", handleResize);

      if (prefersReducedMotion()) {
        return () => {
          mounted = false;
          window.removeEventListener("resize", handleResize);
        };
      }

      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      const nav = document.getElementById("nav");
      const navName = document.getElementById("navname");

      if (!isMobile) {
        ft.style.position = "fixed";
        ft.style.translate = "none";
        gsap.set(ft, {
          xPercent: -50,
          yPercent: -50,
          transformOrigin: "50% 50%",
          force3D: true,
        });
      }

      const chars = ft.querySelectorAll<HTMLElement>(".sc");
      gsap.from(chars, {
        yPercent: 120,
        rotate: 10,
        opacity: 0,
        duration: 1.3,
        stagger: 0.032,
        ease: "expo.out",
        delay: 1.55,
        force3D: true,
      });

      gsap.from(".hm, .hint", {
        opacity: 0,
        y: 20,
        duration: 1.05,
        delay: 1.95,
        ease: "expo.out",
      });

      if (nav && navName && !isMobile) {
        const navLogoSvg = nav.querySelector<SVGElement>(".logo svg");
        const navLogoWrap = nav.querySelector<HTMLElement>(".logo-icon-wrap");
        const navNameInner = nav.querySelector<HTMLElement>(".navname-inner");

        const geo = () => {
          const r = navName.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - startCenterX,
            y: r.top + r.height / 2 - startCenterY,
            s: r.width / ft.offsetWidth,
          };
        };

        const syncPointerEvents = (self: ScrollTrigger) => {
          nav.style.pointerEvents = self.progress > 0.45 ? "auto" : "none";
          ft.style.pointerEvents = self.progress < 0.2 ? "auto" : "none";
          ft.classList.toggle("ft-scrolling", self.progress > 0.02);
        };

        const handleRefresh = (self: ScrollTrigger) => {
          syncTitleSlot();
          syncPointerEvents(self);
        };

        if (navLogoSvg) {
          gsap.set(navLogoSvg, {
            scale: 0.78,
            rotate: -18,
            opacity: 0,
            transformOrigin: "50% 50%",
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: () => `+=${window.innerHeight * 0.85}`,
            scrub: 0.08,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onUpdate: syncPointerEvents,
            onRefresh: handleRefresh,
          },
        });

        tl.to(
          ft,
          {
            x: () => geo().x,
            ease: "power2.inOut",
            duration: 1,
            force3D: true,
          },
          0,
        )
          .to(
            ft,
            {
              y: () => geo().y,
              ease: "power2.out",
              duration: 1,
              force3D: true,
            },
            0,
          )
          .to(
            ft,
            {
              scale: () => geo().s,
              ease: "power3.out",
              duration: 1,
              force3D: true,
            },
            0,
          )
          .to(
            nav,
            {
              opacity: 1,
              duration: 0.42,
              ease: "power2.out",
            },
            0.42,
          );

        if (navLogoSvg) {
          tl.to(
            navLogoSvg,
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              duration: 0.34,
              ease: "power2.out",
              force3D: true,
            },
            0.62,
          );
        }

        tl.to(
          navName,
          {
            opacity: 1,
            duration: 0.14,
            ease: "none",
          },
          0.86,
        ).to(
          ft,
          {
            opacity: 0,
            duration: 0.14,
            ease: "none",
          },
          0.86,
        );

        // Stage 2: scrolling past the Hero tucks EWU INNOVATORS smoothly inside the hex logo
        if (navNameInner) {
          const tlTuck = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "bottom 10%",
              end: () => `+=${window.innerHeight * 0.55}`,
              scrub: 0.12,
              invalidateOnRefresh: true,
            },
          });

          tlTuck.to(
            navNameInner,
            {
              xPercent: -108,
              scale: 0.82,
              opacity: 0,
              ease: "power2.inOut",
              duration: 1,
              force3D: true,
            },
            0,
          );

          if (navLogoWrap) {
            tlTuck
              .to(
                navLogoWrap,
                {
                  scale: 1.18,
                  filter: "drop-shadow(0 0 12px rgba(0, 153, 255, 0.85))",
                  duration: 0.45,
                  ease: "power2.out",
                  force3D: true,
                },
                0.25,
              )
              .to(
                navLogoWrap,
                {
                  scale: 1,
                  filter: "drop-shadow(0 0 0px rgba(0, 153, 255, 0))",
                  duration: 0.45,
                  ease: "power2.inOut",
                  force3D: true,
                },
                0.7,
              );
          }
        }
      }

      return () => {
        mounted = false;
        window.removeEventListener("resize", handleResize);
      };
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef}>
      <h1 className="ft" id="ft" ref={titleRef} aria-label="EWU INNOVATORS">
        <span className="ft-ewu">
          <SplitText text="EWU" by="c" />
        </span>{" "}
        <span className="ft-inn">
          <SplitText text="INNOVATORS" by="c" />
        </span>
      </h1>
      <section className="hero" id="top" ref={heroRef}>
        <div className="glow" />
        <HeroThreeTechWaveCanvas heroRef={heroRef} />

        <div className="hero-layout">
          <div className="hero-top-spacer" aria-hidden="true" />
          <div className="hero-center">
            <div className="hero-title-slot" ref={slotRef} aria-hidden="true" />
            <HeroContent />
          </div>
          <div className="hint">
            Scroll
            <i />
          </div>
        </div>
      </section>
    </div>
  );
}
