import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/constants";

export function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const pathname = request.nextUrl.pathname;
  if (pathname === "/dashboard/soak-refresh" || pathname.startsWith("/dashboard/soak-refresh/")) {
    const refreshToken = request.cookies.get("hr_refresh_token")?.value;
    const rotatedMarker = request.cookies.get("hr_rotated_marker")?.value;

    // Reject missing refresh token or any replay of consumed gen-1 after rotation (REN-4277).
    if (!refreshToken || (rotatedMarker === "1" && refreshToken === "gen-1")) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (refreshToken === "gen-1") {
      const response = NextResponse.next();
      const opts = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        path: "/",
      };
      response.cookies.set("hr_refresh_token", "gen-2", opts);
      response.cookies.set("hr_rotated_marker", "1", opts);
      return response;
    }

    if (refreshToken !== "gen-2") {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
