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
          className="btn m relative mt-2 inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full py-3 font-d text-base font-semibold !text-white"
        >
          <Gamepad2 size={18} />
          <span>Game Zone</span>
          <span className="absolute -top-2.5 right-3 rounded-full bg-rose-500 px-2.5 py-0.5 font-mo text-[11px] leading-none font-bold uppercase text-white ring-2 ring-[#03070c]">
            New
          </span>
        </a>
      </nav>
    </div>
  );
}
