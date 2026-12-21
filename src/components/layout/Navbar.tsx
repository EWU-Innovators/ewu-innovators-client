"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { Button } from "@/components/shared/Button";
import { MobileNavSheet } from "@/components/layout/MobileNavSheet";
import { SplitText } from "@/components/shared/SplitText";
import { NAV_LINKS } from "@/data/home.data";
import { prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function Navbar() {
  const pathname = usePathname();
  const { scrollTo } = useLenisScroll();
  const headerRef = useRef<HTMLElement>(null);
  const linksContainerRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const navNameRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    ),
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  const movePillToIndex = (index: number) => {
    const link = linkRefs.current[index];
    const pill = pillRef.current;
    if (!link || !pill) return;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  };

  const navigateTo = (href: string) => {
    setSheetOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    scrollTo(href);
  };

  useEffect(() => {
    movePillToIndex(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const handleResize = () => movePillToIndex(activeIndex);
    window.addEventListener("resize", handleResize);

    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(() => {
      movePillToIndex(activeIndex);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [activeIndex]);

  useEffect(() => {
    const header = headerRef.current;
    const navName = navNameRef.current;
    if (!header || !navName) return;

    if (pathname !== "/" || prefersReducedMotion() || window.scrollY > 40) {
      header.style.opacity = "1";
      header.style.pointerEvents = "auto";
      navName.style.opacity = "1";
    } else {
      header.style.opacity = "0";
      header.style.pointerEvents = "none";
      navName.style.opacity = "0";
    }
  }, [pathname]);

  useGSAP(
    () => {
      const header = headerRef.current;
      const navName = navNameRef.current;
      if (!header || !navName) return;

      if (prefersReducedMotion() || pathname !== "/") {
        header.style.opacity = "1";
        header.style.pointerEvents = "auto";
        navName.style.opacity = "1";
      }
    },
    { scope: headerRef, dependencies: [pathname] },
  );

  return (
    <>
      <header className="nav" id="nav" ref={headerRef}>
        <a
          className="logo"
          href="#top"
          aria-label="EWU Innovators"
          onClick={(event) => {
            event.preventDefault();
            navigateTo("#top");
          }}
        >
          <span className="logo-icon-wrap">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="var(--cy)"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M16 2.5 28 9.5v13L16 29.5 4 22.5v-13z" />
              <path d="M20.5 11.5h-9v9h9M11.5 16h6" />
              <circle cx="20.5" cy="16" r="1.5" fill="var(--cy)" stroke="none" />
            </svg>
          </span>
          <span
            id="navname"
            className="navname-mask"
            ref={navNameRef}
            aria-label="EWU INNOVATORS"
          >
            <span className="navname-inner">
              <span className="ft-ewu">
                <SplitText text="EWU" by="c" />
              </span>{" "}
              <span className="ft-inn">
                <SplitText text="INNOVATORS" by="c" />
              </span>
            </span>
          </span>
        </a>

        <nav
          className="links"
          id="links"
          aria-label="Main"
          ref={linksContainerRef}
          onMouseLeave={() => movePillToIndex(activeIndex)}
        >
          <span className="pill" id="pill" ref={pillRef} />
          {NAV_LINKS.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                linkRefs.current[index] = el;
              }}
              className={
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href))
                  ? "on"
                  : undefined
              }
              onMouseEnter={() => movePillToIndex(index)}
              onFocus={() => movePillToIndex(index)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          variant="primary"
          size="sm"
          className="join"
          href="#contact"
          onClick={() => setSheetOpen(false)}
        >
          Contact
        </Button>

        <button
          type="button"
          className="burger"
          id="burger"
          aria-label="Open menu"
          aria-expanded={sheetOpen}
          onClick={() => setSheetOpen((prev) => !prev)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M2 5h12M2 11h12" />
          </svg>
        </button>
      </header>

      <MobileNavSheet
        open={sheetOpen}
        links={NAV_LINKS}
        onNavigate={navigateTo}
      />
    </>
  );
}
