"use client";

import { usePathname } from "next/navigation";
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
      </nav>
    </div>
  );
}
