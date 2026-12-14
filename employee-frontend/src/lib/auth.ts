import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const TOKEN_COOKIE = "auth_token";
export const USER_COOKIE = "auth_user";

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 days
};

// Returns the logged-in username, or null
export async function getSession() {
  const store = await cookies();
  const token = store.get(TOKEN_COOKIE)?.value;
  const username = store.get(USER_COOKIE)?.value;
  if (!token || !username) return null;
  return { username };
}

// For API routes: returns a 401 response if nobody is logged in, otherwise null
export async function requireSession() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { message: "Please log in first" },
      { status: 401 }
    );
  }
  return null;
}