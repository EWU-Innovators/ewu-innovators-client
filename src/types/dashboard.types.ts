export type UserRole = "SUPER_ADMIN" | "ADMIN" | "MEMBER";

export type SidebarIconName =
  | "grid"
  | "user"
  | "brief"
  | "post"
  | "clock"
  | "medal"
  | "folder"
  | "users"
  | "star"
  | "invite";

export type SidebarGroup =
  | "Overview"
  | "My workspace"
  | "Content"
  | "Pending Approvals"
  | "Teams"
  | "Members";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: SidebarIconName;
  group: SidebarGroup;
  allowedRoles: UserRole[];
  tag?: string;
}
