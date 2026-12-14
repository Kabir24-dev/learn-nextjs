import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const loggedIn = request.cookies.has("auth_token");

  if (!loggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/employees/:path*"],
};