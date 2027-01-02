"use client";

import { usePathname } from "next/navigation";
import { Gamepad2 } from "lucide-react";
import type { NavLink } from "@/data/nav.data";

interface MobileNavSheetProps {
  open: boolean;
  links: NavLink[];
  onNavigate: (href: string) => void;
}

export function MobileNavSheet({
  open,
  links,
  onNavigate,
}: MobileNavSheetProps) {
  const pathname = usePathname();

  return (
    <div
      className={`${open ? "sheet open" : "sheet"} !bg-[#040a14]/95 !backdrop-blur-lg`}
      id="sheet"
    >
      <nav
        aria-label="Mobile navigation"
        className="flex w-full flex-col px-6 pt-24 pb-10"
      >
        {links.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.href);
              }}
              className={`relative flex items-center justify-between border-b border-white/8 py-4 font-d text-xl font-medium tracking-tight transition-colors duration-200 ${
                isActive ? "pl-3 text-cy" : "text-tx/80 hover:text-tx"
              }`}
            >
              {isActive ? (
                <span className="absolute left-0 h-5 w-[3px] rounded-full bg-cy shadow-[0_0_10px_#38b6ff]" />
              ) : null}
              <span>{item.label}</span>
            </a>
          );
        })}
        <a
          href="/gamezone"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("/gamezone");
          }}
          className="relative mt-2 inline-flex items-center justify-center gap-2 py-2 font-d text-base font-medium tracking-wide text-tx/80 transition-colors duration-200 hover:text-tx"
        >
          <Gamepad2 size={20} />
          <span>Game Zone</span>
          <span className="-mt-5 rounded-full bg-rose-500 px-2 py-0.5 font-mo text-[10px] leading-none font-bold uppercase text-white">
            New
          </span>
        </a>
      </nav>
    </div>
  );
}
