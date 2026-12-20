import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    "";

  const isPortal = host.toLowerCase().startsWith("portal.");
  const isAuthenticated = Boolean(getSessionCookie(request));

  // if (pathname === "/login") {
  //   if (isAuthenticated) {
  //     return NextResponse.redirect(new URL("/", request.url));
  //   }
  //   return NextResponse.next();
  // }

  // // portal.ewuinnovators.com -> serves /dashboard
  // if (isPortal) {
  //   if (!isAuthenticated) {
  //     const loginUrl = new URL("/login", request.url);
  //     loginUrl.searchParams.set("redirect", pathname);
  //     return NextResponse.redirect(loginUrl);
  //   }

  //   const rewritePath = pathname.startsWith("/dashboard")
  //     ? pathname
  //     : `/dashboard${pathname === "/" ? "" : pathname}`;
  //   return NextResponse.rewrite(new URL(rewritePath, request.url));
  // }

  // // Protect /dashboard on main domain
  // if (pathname.startsWith("/dashboard")) {
  //   if (!isAuthenticated) {
  //     const loginUrl = new URL("/login", request.url);
  //     loginUrl.searchParams.set("redirect", pathname);
  //     return NextResponse.redirect(loginUrl);
  //   }

  //   return NextResponse.redirect(
  //     new URL("http://portal.localhost:3000", request.url),
  //   );
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
