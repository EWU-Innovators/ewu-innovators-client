"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  ChevronDown,
  Clock,
  FileText,
  Folder,
  Home,
  KeyRound,
  Laptop,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
  Star,
  User,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DASHBOARD_NAV_ITEMS, ROLE_LABELS } from "@/data/dashboard.data";
import { signOut } from "@/lib/auth-client";
import type {
  SidebarGroup,
  SidebarIconName,
  UserRole,
} from "@/types/dashboard.types";
import { cn } from "@/utils/cn";
import { useCurrentUser } from "@/hooks/queries/useAuth";
import {
  useAllAchievements,
  useMyAchievements,
} from "@/hooks/queries/useAchievements";
import { useAllPosts } from "@/hooks/queries/usePosts";
import {
  useAllTeamProjects,
  useMyTeamProjects,
} from "@/hooks/queries/useTeamProjects";

const GROUP_ORDER: SidebarGroup[] = [
  "Overview",
  "My workspace",
  "Content",
  "Pending Approvals",
  "Teams",
  "Members",
  "Settings",
];

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const props = { size: 18, strokeWidth: 1.7, "aria-hidden": true as const };

  switch (name) {
    case "grid":
      return <LayoutGrid {...props} />;
    case "user":
      return <User {...props} />;
    case "brief":
      return <Briefcase {...props} />;
    case "post":
      return <FileText {...props} />;
    case "clock":
      return <Clock {...props} />;
    case "medal":
      return <Award {...props} />;
    case "folder":
      return <Folder {...props} />;
    case "users":
      return <Users {...props} />;
    case "star":
      return <Star {...props} />;
    case "invite":
      return <UserPlus {...props} />;
    case "settings":
      return <Settings {...props} />;
  }
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(
    pathname.startsWith("/dashboard/settings"),
  );
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
      toast.success("Logged out successfully");
      router.push("/login");
    } catch {
      toast.error("Failed to log out");
    } finally {
      setLoggingOut(false);
    }
  };

  const { data: currentUser, isLoading: isUserLoading } = useCurrentUser();

  const userRole = currentUser?.role?.name as UserRole;
  const roleLabel = ROLE_LABELS[userRole];
  const isAdmin = userRole === "SUPER_ADMIN" || userRole === "ADMIN";
  const { data: allPosts = [] } = useAllPosts(isAdmin);
  const { data: allAchievements = [] } = useAllAchievements(isAdmin);
  const { data: allTeamProjects = [] } = useAllTeamProjects(isAdmin);
  const { data: myAchievements = [] } = useMyAchievements(
    !isAdmin ? currentUser?.id : undefined,
  );
  const { data: myTeamProjects = [] } = useMyTeamProjects(
    !isAdmin ? currentUser?.id : undefined,
  );
  const pendingPostCount = allPosts.filter(
    (post) => post.status === "PENDING",
  ).length;
  const pendingAchievementCount = allAchievements.filter(
    (item) => item.status === "PENDING",
  ).length;
  const pendingProjectCount = allTeamProjects.filter(
    (item) => item.status === "PENDING",
  ).length;
  const myAchievementAlertCount = myAchievements.filter(
    (item) => item.status === "PENDING" || item.status === "REJECTED",
  ).length;
  const myProjectAlertCount = myTeamProjects.filter(
    (item) => item.status === "PENDING" || item.status === "REJECTED",
  ).length;

  const visibleItems = DASHBOARD_NAV_ITEMS.filter((item) =>
    item.allowedRoles.includes(userRole),
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        className="fixed top-4 left-4 z-30 grid h-10 w-10 place-items-center rounded-[10px] border border-white/8 bg-[#06101a]/90 text-tx backdrop-blur-md md:hidden cursor-pointer"
      >
        <Menu size={18} aria-hidden="true" />
      </button>

      {mobileOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-35 bg-black/60 backdrop-blur-xs md:hidden"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[272px] flex-none flex-col border-r border-white/8 bg-[#06101a] transition-transform duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-[11px] px-[22px] pt-[22px] pb-[18px]">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            stroke="var(--cy)"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="h-[26px] w-[26px] flex-none"
            aria-hidden="true"
          >
            <path d="M16 2.5 28 9.5v13L16 29.5 4 22.5v-13z" />
            <path d="M20.5 11.5h-9v9h9M11.5 16h6" />
            <circle cx="20.5" cy="16" r="1.5" fill="var(--cy)" stroke="none" />
          </svg>
          <div>
            <b className="block font-d text-[0.86rem] font-extrabold tracking-[-0.01em] text-tx">
              EWU Innovators
            </b>
            {isUserLoading ? (
              <span className="mt-[4px] block h-3 w-20 animate-pulse rounded bg-white/10" />
            ) : (
              <span className="mt-[2px] block text-[0.72rem] text-mut">
                {roleLabel}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="ml-auto grid h-[30px] w-[30px] place-items-center text-mut hover:text-tx md:hidden cursor-pointer"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Nav */}
        <nav
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-[14px] pt-1 pb-5 [scrollbar-width:thin] [scrollbar-color:rgba(var(--cy-rgb),0.35)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[rgba(var(--cy-rgb),0.35)] hover:[&::-webkit-scrollbar-thumb]:bg-cy"
        >
          {isUserLoading ? (
            <div className="space-y-5 pt-1">
              {[3, 4, 2].map((count, groupIdx) => (
                <div key={groupIdx} className="space-y-1.5">
                  <div className="mx-[10px] mb-2 h-2.5 w-16 animate-pulse rounded bg-white/10" />
                  {Array.from({ length: count }).map((_, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="flex items-center gap-[11px] rounded-[10px] px-[10px] py-[10px]"
                    >
                      <div className="h-[18px] w-[18px] shrink-0 animate-pulse rounded bg-white/10" />
                      <div className="h-3.5 flex-1 animate-pulse rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            GROUP_ORDER.map((group) => {
              const groupItems = visibleItems.filter(
                (item) => item.group === group,
              );
              if (groupItems.length === 0) return null;

              if (group === "Settings") {
                return (
                  <div key={group} className="mt-5 first:mt-1">
                    <span className="block px-[10px] pb-2 font-mo text-[0.68rem] font-semibold tracking-[0.07em] text-mut opacity-75">
                      {group}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSettingsOpen((prev) => !prev)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[10px] px-[10px] py-[10px] text-[0.87rem] font-medium text-mut transition-colors duration-250 hover:bg-white/4 hover:text-tx"
                    >
                      <span className="flex items-center gap-[11px]">
                        <Settings size={18} strokeWidth={1.7} />
                        <span>Privacy</span>
                      </span>
                      <ChevronDown
                        size={15}
                        className={cn(
                          "transition-transform duration-300",
                          settingsOpen && "rotate-180",
                        )}
                      />
                    </button>

                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        settingsOpen
                          ? "mt-1 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-4 space-y-1 border-l border-white/10 pl-3">
                          <Link
                            href="/dashboard/settings/account"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium transition-colors",
                              pathname === "/dashboard/settings/account"
                                ? "bg-[rgba(var(--cy-rgb),0.11)] text-cy"
                                : "text-mut hover:bg-white/4 hover:text-tx",
                            )}
                          >
                            <User size={15} strokeWidth={1.7} />
                            <span>Account Information</span>
                          </Link>
                          <Link
                            href="/dashboard/settings/change-password"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium transition-colors",
                              pathname === "/dashboard/settings/change-password"
                                ? "bg-[rgba(var(--cy-rgb),0.11)] text-cy"
                                : "text-mut hover:bg-white/4 hover:text-tx",
                            )}
                          >
                            <KeyRound size={15} strokeWidth={1.7} />
                            <span>Change Password</span>
                          </Link>
                          <Link
                            href="/dashboard/settings/sessions"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium transition-colors",
                              pathname === "/dashboard/settings/sessions"
                                ? "bg-[rgba(var(--cy-rgb),0.11)] text-cy"
                                : "text-mut hover:bg-white/4 hover:text-tx",
                            )}
                          >
                            <Laptop size={15} strokeWidth={1.7} />
                            <span>Where I am logged in</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={group} className="mt-5 first:mt-1">
                  <span className="block px-[10px] pb-2 font-mo text-[0.68rem] font-semibold tracking-[0.07em] text-mut opacity-75">
                    {group}
                  </span>

                  {groupItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "relative mb-[2px] flex items-center gap-[11px] rounded-[10px] px-[10px] py-[10px] text-[0.87rem] font-medium transition-colors duration-250",
                          isActive
                            ? "bg-[rgba(var(--cy-rgb),0.11)] text-cy"
                            : "text-mut hover:bg-white/4 hover:text-tx",
                        )}
                      >
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 -left-[14px] h-[18px] w-[3px] -translate-y-1/2 rounded-r-[3px] bg-cy shadow-[0_0_8px_var(--cy)]"
                        />
                      ) : null}
                      <span
                        className={cn(
                          "flex-none",
                          isActive ? "opacity-100" : "opacity-85",
                        )}
                      >
                        <SidebarIcon name={item.icon} />
                      </span>
                      <span>{item.label}</span>
                      {(() => {
                        const badgeCount =
                          item.href === "/dashboard/posts/pending"
                            ? pendingPostCount
                            : item.href === "/dashboard/achievements/pending"
                              ? pendingAchievementCount
                              : item.href === "/dashboard/projects/pending"
                                ? pendingProjectCount
                                : item.href === "/dashboard/my-achievements"
                                  ? myAchievementAlertCount
                                  : item.href === "/dashboard/my-team-projects"
                                    ? myProjectAlertCount
                                    : 0;

                        return badgeCount > 0 ? (
                          <span className="ml-auto grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-cy px-1.5 font-mo text-[11px] font-bold leading-none text-[#040a12]">
                            {badgeCount}
                          </span>
                        ) : null;
                      })()}
                    </Link>
                  );
                })}
              </div>
            );
          }))}
        </nav>

        {/* Home & Footer */}
        <div className="border-t border-white/8 px-[14px] py-3">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="mb-2 flex items-center gap-[11px] rounded-[10px] px-[10px] py-[9px] text-[0.85rem] font-medium text-mut transition-colors duration-250 hover:bg-white/4 hover:text-cy"
          >
            <Home size={17} strokeWidth={1.7} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-[11px] rounded-[10px] px-[10px] py-[9px] text-[0.85rem] font-medium text-mut transition-colors duration-200 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50 cursor-pointer"
          >
            <LogOut size={17} strokeWidth={1.7} aria-hidden="true" />
            <span>{loggingOut ? "Logging out..." : "Log out"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
