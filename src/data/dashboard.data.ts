import type { SidebarNavItem, UserRole } from "@/types/dashboard.types";

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  MEMBER: "Member",
};

export const DASHBOARD_NAV_ITEMS: SidebarNavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "grid",
    group: "Overview",
    allowedRoles: ["SUPER_ADMIN", "ADMIN", "MEMBER"],
  },
  {
    label: "My profile",
    href: "/dashboard/profile",
    icon: "user",
    group: "My workspace",
    allowedRoles: ["SUPER_ADMIN", "ADMIN", "MEMBER"],
  },
  {
    label: "My projects",
    href: "/dashboard/my-projects",
    icon: "brief",
    group: "My workspace",
    allowedRoles: ["SUPER_ADMIN", "ADMIN", "MEMBER"],
  },
  {
    label: "My posts",
    href: "/dashboard/my-posts",
    icon: "post",
    group: "Content",
    allowedRoles: ["SUPER_ADMIN", "ADMIN", "MEMBER"],
  },
  {
    label: "All posts",
    href: "/dashboard/posts",
    icon: "post",
    group: "Content",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "Pending approvals",
    href: "/dashboard/posts/pending",
    icon: "clock",
    group: "Content",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "Pending posts",
    href: "/dashboard/my-posts/pending",
    icon: "clock",
    group: "Content",
    allowedRoles: ["MEMBER"],
  },
  {
    label: "Achievements",
    href: "/dashboard/achievements",
    icon: "medal",
    group: "Content",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "Projects",
    href: "/dashboard/projects",
    icon: "folder",
    group: "Content",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "My teams",
    href: "/dashboard/my-teams",
    icon: "users",
    group: "Teams",
    allowedRoles: ["SUPER_ADMIN", "ADMIN", "MEMBER"],
  },
  {
    label: "All teams",
    href: "/dashboard/teams",
    icon: "users",
    group: "Teams",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "Team showcase",
    href: "/dashboard/team-showcase",
    icon: "star",
    group: "Teams",
    allowedRoles: ["SUPER_ADMIN"],
  },
  {
    label: "All members",
    href: "/dashboard/members",
    icon: "users",
    group: "Members",
    allowedRoles: ["SUPER_ADMIN", "ADMIN"],
  },
  {
    label: "Invite member",
    href: "/dashboard/invite",
    icon: "invite",
    group: "Members",
    allowedRoles: ["SUPER_ADMIN"],
  },
];
