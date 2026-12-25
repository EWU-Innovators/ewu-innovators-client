export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Team", href: "/team" },
  { label: "Achievement", href: "/achievements" },
  { label: "Blog", href: "/blogs" },
  { label: "Project", href: "/projects" },
  { label: "About Us", href: "/about-us" },
];
