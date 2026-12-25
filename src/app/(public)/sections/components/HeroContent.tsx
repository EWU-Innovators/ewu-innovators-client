"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/shared/Button";
import { HERO_PHRASES } from "@/data/home.data";

const subscribeReducedMotion = (callback: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotionSnapshot = () => false;

export function HeroContent() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (reducedMotion) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId = 0;

    const tick = () => {
      const phrase = HERO_PHRASES[phraseIndex];
      setTypedText(phrase.slice(0, charIndex));

      if (!deleting && charIndex < phrase.length) {
        charIndex += 1;
        timerId = window.setTimeout(tick, 70);
      } else if (!deleting) {
        deleting = true;
        timerId = window.setTimeout(tick, 1300);
      } else if (charIndex > 0) {
        charIndex -= 1;
        timerId = window.setTimeout(tick, 35);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % HERO_PHRASES.length;
        timerId = window.setTimeout(tick, 250);
      }
    };

    timerId = window.setTimeout(tick, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [reducedMotion]);

  return (
    <div className="hm">
      <p className="hm-lead">
        A student-led technology and research community at East West University,
        building intelligent systems, engineering practical solutions, and
        exploring the frontiers of technology.
        <span className="type" id="type">
          {reducedMotion ? HERO_PHRASES.join(" ") : typedText}
        </span>
      </p>

      <div className="cta flex flex-nowrap items-center justify-center gap-2.5 sm:gap-3">
        <Button
          variant="primary"
          href="#projects"
          withArrow
          className="!px-4.25 !py-3 !text-[0.82rem] whitespace-nowrap sm:!px-6 sm:!py-3 sm:!text-sm"
        >
          See our projects
        </Button>
        <Button
          variant="glass"
          href="#contact"
          className="!px-4.25 !py-3 !text-[0.82rem] whitespace-nowrap sm:!px-6 sm:!py-3 sm:!text-sm"
        >
          Contact us
        </Button>
      </div>
    </div>
  );
}
