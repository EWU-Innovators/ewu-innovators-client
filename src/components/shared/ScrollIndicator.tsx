"use client";

import { useEffect, useRef } from "react";
import { useLenisScroll } from "@/components/providers/LenisProvider";

export function ScrollIndicator() {
  const { scrollTo } = useLenisScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    const updateThumb = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        track.style.display = "none";
        return;
      }
      track.style.display = "";
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const travel = track.clientHeight - thumb.offsetHeight;
      thumb.style.transform = `translate3d(0, ${progress * travel}px, 0)`;
    };

    let rafId = 0;
    const handleScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateThumb);
    };

    updateThumb();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver(updateThumb);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollToClientY = (clientY: number, immediate: boolean) => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    const rect = track.getBoundingClientRect();
    const usable = rect.height - thumb.offsetHeight;
    if (usable <= 0) return;

    const ratio = Math.min(
      Math.max((clientY - rect.top - thumb.offsetHeight / 2) / usable, 0),
      1,
    );
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    scrollTo(ratio * maxScroll, { immediate });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const track = trackRef.current;
    if (!track) return;

    track.setPointerCapture(event.pointerId);
    scrollToClientY(event.clientY, false);

    const handleMove = (moveEvent: PointerEvent) => {
      scrollToClientY(moveEvent.clientY, true);
    };

    const handleUp = (upEvent: PointerEvent) => {
      if (track.hasPointerCapture(upEvent.pointerId)) {
        track.releasePointerCapture(upEvent.pointerId);
      }
      track.removeEventListener("pointermove", handleMove);
      track.removeEventListener("pointerup", handleUp);
      track.removeEventListener("pointercancel", handleUp);
    };

    track.addEventListener("pointermove", handleMove);
    track.addEventListener("pointerup", handleUp);
    track.addEventListener("pointercancel", handleUp);
  };

  return (
    <div
      className="floating-scroll"
      ref={trackRef}
      onPointerDown={handlePointerDown}
      aria-hidden="true"
    >
      <div className="floating-scroll-thumb" ref={thumbRef} />
    </div>
  );
}
