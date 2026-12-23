"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function TeamCardsScrollActive({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>(".mc"));
    if (cards.length === 0) return;

    const updateActiveCard = () => {
      if (window.innerWidth > 1024) {
        cards.forEach((c) => c.classList.remove("in-view"));
        return;
      }

      const viewportCenter = window.innerHeight / 2;
      let closestCard: HTMLElement | null = null;
      let minDistance = Infinity;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestCard = card;
        }
      });

      cards.forEach((card) => {
        card.classList.toggle("in-view", card === closestCard);
      });
    };

    updateActiveCard();
    window.addEventListener("scroll", updateActiveCard, { passive: true });
    window.addEventListener("resize", updateActiveCard, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
