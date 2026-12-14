import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { loginSchema } from "@/lib/validations";
import { TOKEN_COOKIE, USER_COOKIE, cookieOptions } from "@/lib/auth";

const STRAPI_URL = process.env.STRAPI_URL ?? "http://127.0.0.1:1337";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    // Note: no API token here. Login uses the person's own credentials.
    const res = await fetch(`${STRAPI_URL}/api/auth/local`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { message: "Wrong username/email or password" },
        { status: 401 }
      );
    }

    const { jwt, user } = await res.json();

    const store = await cookies();
    store.set("auth_token", jwt, cookieOptions);
    store.set("auth_user", user.username, cookieOptions);

    return NextResponse.json({ username: user.username });
  } catch {
    return NextResponse.json(
      { message: "Cannot reach the server. Is Strapi running?" },
      { status: 500 }
    );
  }
}