"use client";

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
  return (
    <div className={open ? "sheet open" : "sheet"} id="sheet">
      {links.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(item.href);
          }}
        >
          {item.label}
        </a>
      ))}
      <a
        href="#contact"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("#contact");
        }}
      >
        Contact
      </a>
    </div>
  );
}
