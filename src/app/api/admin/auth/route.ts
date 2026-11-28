import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  isAdminAuthenticated,
  signAdminToken,
} from "@/lib/auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const secret = typeof body?.secret === "string" ? body.secret : "";
    const expected = process.env.ADMIN_PANEL_SECRET;

    if (!expected) {
      return NextResponse.json(
        { error: "ADMIN_PANEL_SECRET is not configured on the server." },
        { status: 500 }
      );
    }

    if (!secret || secret !== expected) {
      return NextResponse.json(
        { error: "Invalid admin secret." },
        { status: 401 }
      );
    }

    const token = await signAdminToken();
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
