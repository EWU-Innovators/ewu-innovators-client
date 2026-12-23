import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { DASHBOARD_NAV_ITEMS } from "./data/dashboard.data";

import type { UserRole } from "./types/dashboard.types";

async function getCurrentUserRole(
  request: NextRequest,
): Promise<UserRole | null> {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";
    const res = await fetch(`${apiBase}/users/me`, {
      headers: {
        cookie: request.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { role?: { name?: UserRole } };
    };
    return json?.data?.role?.name ?? null;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    "";

  const isPortal = host.toLowerCase().startsWith("portal.");
  const isAuthenticated = Boolean(getSessionCookie(request));

  if (pathname === "/login") {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // portal.ewuinnovators.com -> serves /dashboard
  if (isPortal) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const rewritePath = pathname.startsWith("/dashboard")
      ? pathname
      : `/dashboard${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(new URL(rewritePath, request.url));
  }

  // Protect /dashboard on main domain
  if (pathname.startsWith("/dashboard")) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const currentUserRole = await getCurrentUserRole(request);
    if (currentUserRole) {
      const allowed = DASHBOARD_NAV_ITEMS.some(
        (item) =>
          item.allowedRoles.includes(currentUserRole) &&
          (pathname === item.href ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(`${item.href}/`))),
      );
      if (!allowed) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    // return NextResponse.redirect(
    //   new URL("http://portal.localhost:3000", request.url),
    // );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
