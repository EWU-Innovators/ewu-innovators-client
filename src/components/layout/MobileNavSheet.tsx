"use client";

import type { NavLinkItem } from "@/types/home.types";

interface MobileNavSheetProps {
  open: boolean;
  links: NavLinkItem[];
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
