import { cookies } from "next/headers";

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