"use client";

import { useEffect } from "react";

const CARD_SELECTOR = ".pc, .ach-card, .mc, .pcd, .mail";
const MOBILE_OR_TOUCH_QUERY = "(hover: none), (max-width: 1024px)";

/**
 * Highlights strictly one visible card at a time on touch screens and small
 * viewports (<= 1024px) — selecting the card closest to viewport center.
 */
export function ScrollFocusObserver() {
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_OR_TOUCH_QUERY);
    let currentActive: HTMLElement | null = null;
    let rafId = 0;

    const clearActive = () => {
      if (currentActive) {
        currentActive.classList.remove("in-view");
        currentActive = null;
      }
      document
        .querySelectorAll<HTMLElement>(`${CARD_SELECTOR}.in-view`)
        .forEach((el) => el.classList.remove("in-view"));
    };

    const updateFocusedCard = () => {
      rafId = 0;

      if (!mql.matches) {
        clearActive();
        return;
      }

      const vh = window.innerHeight;
      const focusY = vh * 0.5;
      const minBottom = vh * 0.16;
      const maxTop = vh * 0.84;

      const targets = document.querySelectorAll<HTMLElement>(CARD_SELECTOR);
      let bestTarget: HTMLElement | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.height === 0 || rect.width === 0) continue;
        if (rect.bottom <= minBottom || rect.top >= maxTop) continue;

        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - focusY);

        if (distance < bestDistance) {
          bestDistance = distance;
          bestTarget = el;
        }
      }

      if (bestTarget !== currentActive) {
        if (currentActive) {
          currentActive.classList.remove("in-view");
        }
        if (bestTarget) {
          bestTarget.classList.add("in-view");
        }
        currentActive = bestTarget;
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateFocusedCard);
    };

    const handleMediaChange = () => {
      if (!mql.matches) {
        clearActive();
      } else {
        scheduleUpdate();
      }
    };

    updateFocusedCard();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    mql.addEventListener("change", handleMediaChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mql.removeEventListener("change", handleMediaChange);
      clearActive();
    };
  }, []);

  return null;
}
