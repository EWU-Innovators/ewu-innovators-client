"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/utils/gsapAnimations";

interface LenisContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

interface LenisProviderProps {
  children: ReactNode;
}

function LenisScrollToTop({
  lenisRef,
}: {
  lenisRef: RefObject<Lenis | null>;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
  }, [pathname, lenisRef]);

  return null;
}

export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    if (pausedRef.current) {
      lenis.stop();
    }

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let active = true;
    fontsReady.then(() => {
      if (active) {
        ScrollTrigger.refresh();
      }
    });

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    return () => {
      active = false;
      window.removeEventListener("load", handleLoad);
      window.cancelAnimationFrame(rafId);
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo: LenisContextValue["scrollTo"] = (target, options) => {
    const instance = lenisRef.current;
    if (instance) {
      instance.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration,
        immediate: options?.immediate,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const stop = () => {
    pausedRef.current = true;
    lenisRef.current?.stop();
  };

  const start = () => {
    pausedRef.current = false;
    lenisRef.current?.start();
  };

  return (
    <LenisContext.Provider value={{ scrollTo, stop, start }}>
      <Suspense fallback={null}>
        <LenisScrollToTop lenisRef={lenisRef} />
      </Suspense>
      {children}
    </LenisContext.Provider>
  );
}
