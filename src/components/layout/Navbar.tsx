"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Gamepad2 } from "lucide-react";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { MobileNavSheet } from "@/components/layout/MobileNavSheet";
import { SplitText } from "@/components/shared/SplitText";
import { NAV_LINKS } from "@/data/nav.data";
import { prefersReducedMotion, useGSAP } from "@/utils/gsapAnimations";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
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
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) scrollTo(href);
      return;
    }
    router.push(href);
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

      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      if (prefersReducedMotion() || pathname !== "/" || isMobile) {
        header.style.opacity = "1";
        header.style.pointerEvents = "auto";
        navName.style.opacity = "1";
      }
    },
    { scope: headerRef, dependencies: [pathname] },
  );

  return (
    <>
      <header
        className="nav max-[900px]:!opacity-100 max-[900px]:!pointer-events-auto"
        id="nav"
        ref={headerRef}
      >
        <Link className="logo" href={"/"} aria-label="EWU Innovators">
          <span className="logo-icon-wrap">
            <Image
              src="/images/logo.png"
              alt="EWU Innovators"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
          </span>
          <span
            id="navname"
            className="navname-mask max-[900px]:!hidden"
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
        </Link>

        <nav
          className="links !ml-auto !mr-0"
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
                (
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href)
                )
                  ? "on"
                  : undefined
              }
              onMouseEnter={() => movePillToIndex(index)}
              onFocus={() => movePillToIndex(index)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/gamezone"
            className="btn m relative ml-2 inline-flex items-center gap-1.5 !text-white"
          >
            <Gamepad2 size={14} />
            <span>Game Zone</span>
            <span className="absolute -top-2.5 -right-2 rounded-full bg-rose-500 px-2 py-0.5 font-mo text-[11px] leading-none font-bold uppercase text-white ring-2 ring-[#03070c]">
              New
            </span>
          </Link>
        </nav>

        <button
          type="button"
          className="burger"
          id="burger"
          aria-label={sheetOpen ? "Close menu" : "Open menu"}
          aria-expanded={sheetOpen}
          onClick={() => setSheetOpen((prev) => !prev)}
        >
          <span className="relative flex h-4 w-4 flex-col items-center justify-center">
            <span
              className={`block h-[1.8px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${
                sheetOpen
                  ? "translate-y-[0.9px] rotate-45"
                  : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`block h-[1.8px] w-4 rounded-full bg-current transition-transform duration-300 ease-out ${
                sheetOpen
                  ? "-translate-y-[0.9px] -rotate-45"
                  : "translate-y-[3px]"
              }`}
            />
          </span>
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
