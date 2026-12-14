import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { TOKEN_COOKIE, USER_COOKIE } from "@/lib/auth";

export async function POST() {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  store.delete(USER_COOKIE);
  return NextResponse.json({ message: "Logged out" });
}